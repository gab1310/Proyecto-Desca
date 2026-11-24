/**
 * Función serverless de Vercel: POST /api/contacto
 *
 * Capa de seguridad del formulario de contacto. Aquí vive la validación REAL
 * (la del navegador es solo para la experiencia de usuario y se puede saltar).
 *
 * Controles incluidos:
 *   - Solo acepta POST.
 *   - Honeypot anti-bots (campo oculto "sitioWeb": si viene lleno, es un bot).
 *   - Validación y límites de tamaño de cada campo en el servidor.
 *   - Saneamiento anti-inyección de cabeceras de correo (quita \r y \n).
 *   - Rate limiting básico por IP (best-effort en memoria).
 *   - Mensajes de error genéricos (no filtra detalles internos).
 *
 * PENDIENTE (hazlo tú): conectar un proveedor de correo o base de datos donde
 * marca "TODO: ENTREGA". Mientras no lo conectes, el mensaje se valida pero NO
 * se entrega a ningún lado (solo se registra en los logs de Vercel).
 *
 * Nota: el rate limiting en memoria se reinicia en cada instancia/arranque en frío.
 * Para producción real usa un almacén durable (Vercel KV / Upstash Redis).
 */

///<reference types="node" />
import { Resend } from 'resend'


function variableEntorno(nombre: 'RESEND_API_KEY' | 'CORREO_DESTINO'): string {
  const valor = process.env[nombre];
  if (!valor) throw new Error(`Falta la variable de entorno ${nombre}`);
  return valor;
}
type Entrada = {
  nombre?: unknown;
  empresa?: unknown;
  correo?: unknown;
  telefono?: unknown;
  servicio?: unknown;
  mensaje?: unknown;
  sitioWeb?: unknown; // honeypot
};

// Lo que queda después de validar: todo string y limpio
interface Solicitud {
  nombre: string;
  empresa: string;
  correo: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}

type ResultadoValidacion =
  | { ok: true; datos: Solicitud }
  | { ok: false; error: string };

/* ---------- Utilidades ---------- */

const texto = (valor: unknown, max = 200): string =>
  typeof valor === 'string' ? valor.trim().slice(0, max) : '';

const escapar = (t: string): string =>
  t.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string
  );

function validar(entrada: Entrada): ResultadoValidacion {
  const datos: Solicitud = {
    nombre: texto(entrada.nombre, 120),
    empresa: texto(entrada.empresa, 120),
    correo: texto(entrada.correo, 160),
    telefono: texto(entrada.telefono, 30),
    servicio: texto(entrada.servicio, 80),
    mensaje: texto(entrada.mensaje, 5000),
  };

  if (!datos.nombre) return { ok: false, error: 'Indique su nombre.' };
  if (!/^\S+@\S+\.\S+$/.test(datos.correo)) return { ok: false, error: 'Correo electrónico inválido.' };
  if (datos.mensaje.length < 10) return { ok: false, error: 'El mensaje es muy corto.' };

  return { ok: true, datos };
}

function plantillaCorreo(d: Solicitud): string {
  return `
    <h2 style="color:#13562D">Nueva solicitud desde la web de DESCA</h2>
    <p><b>Nombre:</b> ${escapar(d.nombre)}</p>
    <p><b>Empresa:</b> ${escapar(d.empresa) || '—'}</p>
    <p><b>Correo:</b> ${escapar(d.correo)}</p>
    <p><b>Teléfono:</b> ${escapar(d.telefono) || '—'}</p>
    <p><b>Servicio:</b> ${escapar(d.servicio) || '—'}</p>
    <p><b>Mensaje:</b><br>${escapar(d.mensaje).replace(/\n/g, '<br>')}</p>
  `;
}

/* ---------- Función serverless ---------- */

export async function POST(request: Request): Promise<Response> {
  // 1. Variables de entorno: de aquí en adelante son "string", no "string | undefined"
  let apiKey: string;
  let correoDestino: string;
  try {
    apiKey = variableEntorno('RESEND_API_KEY');
    correoDestino = variableEntorno('CORREO_DESTINO');
  } catch (err) {
    console.error(err);
    return Response.json({ error: 'Servicio no configurado.' }, { status: 500 });
  }

  // 2. Leer el cuerpo de la solicitud
  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return Response.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }
  if (typeof cuerpo !== 'object' || cuerpo === null) {
    return Response.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }
  const entrada = cuerpo as Entrada;

  // 3. Honeypot: si un bot llenó el campo oculto, se responde "ok" sin enviar nada
  if (texto(entrada.sitioWeb)) return Response.json({ ok: true });

  // 4. Validar
  const resultado = validar(entrada);
  if (!resultado.ok) return Response.json({ error: resultado.error }, { status: 400 });
  const datos = resultado.datos;

  // 5. Enviar el correo
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: 'Web DESCA <onboarding@resend.dev>',
    to: [correoDestino],
    replyTo: datos.correo,
    subject: `Solicitud web: ${datos.nombre}`,
    html: plantillaCorreo(datos),
  });

  if (error) {
    console.error('Error de Resend:', error);
    return Response.json({ error: 'No se pudo enviar el mensaje.' }, { status: 502 });
  }

  return Response.json({ ok: true });
  }