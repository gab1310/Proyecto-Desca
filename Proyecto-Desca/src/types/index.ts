// Tipos compartidos del sitio.
import type { NombreIcono } from '../components/ui/Icono';

export interface DatosContacto {
  telefono: string;
  telefonoCampo: string;
  correo: string;
  direccion: string;
  horario: string;
}

export interface Empresa {
  nombre: string;
  nombreCompleto: string;
  rif: string;
  eslogan: string;
  descripcionCorta: string;
  contacto: DatosContacto;
  redes: {
    linkedin: string;
    instagram: string;
  };
}

export interface Cifra {
  valor: number;
  sufijo: string;
  etiqueta: string;
  decimales?: number;
}

export interface Valor {
  titulo: string;
  texto: string;
}

export interface ItemMenu {
  texto: string;
  ruta: string;
}

export interface Servicio {
  slug: string;
  titulo: string;
  icono: NombreIcono;
  resumen: string;
  descripcion: string;
  alcance: string[];
}

export const REGIONES = ['Occidente', 'Oriente', 'Faja Petrolífera del Orinoco', 'Costa afuera'] as const;
export type Region = (typeof REGIONES)[number];
export type FiltroRegion = Region | 'Todas';

export interface Proyecto {
  id: number;
  titulo: string;
  cliente: string;
  region: Region;
  anio: number;
  servicio: string;
  resumen: string;
  imagen?: string;
}

export interface Miga {
  texto: string;
  ruta?: string;
}
