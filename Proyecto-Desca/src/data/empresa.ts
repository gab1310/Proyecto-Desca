// Datos generales de la empresa.
import type { Cifra, Empresa, Valor } from '../types';

// ⚠ Los valores marcados con "EJEMPLO" son de relleno: reemplácelos con datos reales antes de publicar.

export const empresa: Empresa = {
  nombre: 'DESCA',
  nombreCompleto: 'Desvíos Controlados, C.A.',
  rif: 'J-00000000-0', // EJEMPLO
  eslogan: 'Precisión en cada grado de la trayectoria',
  descripcionCorta:
    'Empresa venezolana especializada en perforación direccional y desvíos controlados de pozos, al servicio de PDVSA, sus empresas mixtas y operadoras del sector.',
  contacto: {
    telefono: '+58 261-000-0000', // EJEMPLO
    telefonoCampo: '+58 414-000-0000', // EJEMPLO (guardia operacional)
    correo: 'infodesvioscontrolados@gmail.com', // EJEMPLO
    direccion: 'Av. Principal, Edif. Sede, Piso 1, Maracaibo, estado Zulia, Venezuela', // EJEMPLO
    horario: 'Lunes a viernes, 7:30 a.m. a 4:30 p.m.',
  },
  redes: {
    linkedin: '#',
    instagram: '#',
  },
};

// Cifras destacadas (barra de estadísticas). EJEMPLO: reemplazar con cifras verificadas.
export const cifras: Cifra[] = [
  { valor: 25, sufijo: '+', etiqueta: 'Años de experiencia' },
  { valor: 600, sufijo: '+', etiqueta: 'Pozos perforados' },
  { valor: 1.2, sufijo: ' MM', etiqueta: 'Horas hombre sin accidentes', decimales: 1 },
  { valor: 4, sufijo: '', etiqueta: 'Regiones operacionales' },
];

export const valores: Valor[] = [
  { titulo: 'Seguridad', texto: 'Ningún trabajo es tan urgente como para no hacerlo de forma segura.' },
  { titulo: 'Precisión', texto: 'Cada pozo llega a su objetivo geológico con la trayectoria planificada.' },
  { titulo: 'Compromiso', texto: 'Cumplimos lo acordado con el cliente, en tiempo y en presupuesto.' },
  { titulo: 'Talento venezolano', texto: 'Formamos y desarrollamos personal técnico de nuestras regiones petroleras.' },
];

// Clientes: solo nombres (no usar logos de terceros sin autorización).
export const clientes: string[] = ['PDVSA', 'Empresas mixtas', 'Operadoras privadas', 'Cliente 4', 'Cliente 5']; // EJEMPLO
