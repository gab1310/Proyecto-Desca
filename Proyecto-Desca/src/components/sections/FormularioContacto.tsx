import { useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from 'react';
import Boton from '../ui/Boton';
import { servicios } from '../../data/servicios';
import styles from './FormularioContacto.module.css';

interface DatosFormulario {
  nombre: string;
  empresa: string;
  correo: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}
type RespuestaApi = {ok:true} | {error: string}
type CampoFormulario = keyof DatosFormulario;
type Errores = Partial<Record<CampoFormulario, string>>;
type EstadoEnvio = 'inactivo' | 'enviando' | 'enviado' | 'error';

const inicial: DatosFormulario = { nombre: '', empresa: '', correo: '', telefono: '', servicio: '', mensaje: '' };

const TIEMPO_LIMITE_MS = 15000

function validar(datos: DatosFormulario): Errores {
  const errores: Errores = {};
  if (!datos.nombre.trim()) errores.nombre = 'Indique su nombre y apellido.';
  if (!/^\S+@\S+\.\S+$/.test(datos.correo)) errores.correo = 'Indique un correo electrónico válido.';
  if (datos.telefono && !/^[+\d\s()-]{7,}$/.test(datos.telefono)) errores.telefono = 'Revise el número de teléfono.';
  if (datos.mensaje.trim().length < 10) errores.mensaje = 'Cuéntenos un poco más sobre su requerimiento.';
  return errores;
}

export default function FormularioContacto() {
  const [datos, setDatos] = useState<DatosFormulario>(inicial);
  const [errores, setErrores] = useState<Errores>({});
  const [estado, setEstado] = useState<EstadoEnvio>('inactivo');
  const [mensajeError, setMensajeError] = useState('')

  const cambiar = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setDatos({ ...datos, [e.target.name as CampoFormulario]: e.target.value });

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    //Validación rápida para el usuario en el navegador 
    const encontrados = validar(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length) return;

    setEstado('enviando');
    setMensajeError('');

    const controlador = new AbortController();
    const temporizador = setTimeout(() => controlador.abort(), TIEMPO_LIMITE_MS);

     try {
      // 3. Envío a la función serverless
      const respuesta = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
        signal: controlador.signal,
      });

      const resultado = (await respuesta.json().catch(() => null)) as RespuestaApi | null;

       if (!respuesta.ok || !resultado || 'error' in resultado) {
        throw new Error(
          resultado && 'error' in resultado
            ? resultado.error
            : 'No se pudo enviar el mensaje. Intente de nuevo o llámenos.'
        );
      }
      setEstado('enviado');
      setDatos(inicial);
    } catch (err) {
      const abortado = err instanceof DOMException && err.name === 'AbortError';
      setMensajeError(
        abortado
          ? 'El servidor tardó demasiado en responder. Intente de nuevo.'
          : err instanceof Error
            ? err.message
            : 'No se pudo enviar el mensaje. Intente de nuevo o llámenos.'
      );
      setEstado('error');
    } finally {
      clearTimeout(temporizador);
    }
  };

    
  if (estado === 'enviado') {
    return (
      <div className={styles.exito} role="status">
        <h3>¡Mensaje recibido!</h3>
        <p>Gracias por escribirnos. Un representante de DESCA se comunicará con usted en un lapso de 24 a 48 horas hábiles.</p>
        <Boton variante="secundario" onClick={() => setEstado('inactivo')}>Enviar otro mensaje</Boton>
      </div>
    );
  }

  const campo = (nombre: CampoFormulario, etiqueta: string, props: InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className={styles.campo}>
      <label htmlFor={nombre}>{etiqueta}</label>
      <input
        id={nombre}
        name={nombre}
        value={datos[nombre]}
        onChange={cambiar}
        aria-invalid={!!errores[nombre]}
        aria-describedby={errores[nombre] ? `${nombre}-error` : undefined}
        {...props}
      />
      {errores[nombre] && <span id={`${nombre}-error`} className={styles.error}>{errores[nombre]}</span>}
    </div>
  );

  return (
    <form className={styles.formulario} onSubmit={enviar} noValidate>
      <div className={styles.fila}>
        {campo('nombre', 'Nombre y apellido *', { autoComplete: 'name' })}
        {campo('empresa', 'Empresa u organización', { autoComplete: 'organization' })}
      </div>
      <div className={styles.fila}>
        {campo('correo', 'Correo electrónico *', { type: 'email', autoComplete: 'email' })}
        {campo('telefono', 'Teléfono', { type: 'tel', autoComplete: 'tel', placeholder: '0414-000-0000' })}
      </div>

      <div className={styles.campo}>
        <label htmlFor="servicio">Servicio de interés</label>
        <select id="servicio" name="servicio" value={datos.servicio} onChange={cambiar}>
          <option value="">Seleccione una opción</option>
          {servicios.map((s) => <option key={s.slug} value={s.slug}>{s.titulo}</option>)}
          <option value="otro">Otro</option>
        </select>
      </div>

      <div className={styles.campo}>
        <label htmlFor="mensaje">Mensaje *</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={5}
          maxLength={5000}
          value={datos.mensaje}
          onChange={cambiar}
          aria-invalid={!!errores.mensaje}
          aria-describedby={errores.mensaje ? 'mensaje-error' : undefined}
        />
        {errores.mensaje && <span id="mensaje-error" className={styles.error}>{errores.mensaje}</span>}
      </div>

      {estado === 'error' && <p className={styles.error} role='alert'>{mensajeError}</p>}

      <Boton type="submit" disabled={estado === 'enviando'}>
        {estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}
      </Boton>
    </form>
  );
}
