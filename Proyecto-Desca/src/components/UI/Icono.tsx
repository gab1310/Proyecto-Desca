import type { ReactNode } from 'react';

// Íconos de línea propios, con el mismo trazo grueso del logo.
const trazos = {
  trayectoria: (
    <>
      <path d="M6 3v9c0 5 4 9 9 9h6" />
      <circle cx="21" cy="21" r="1.5" />
    </>
  ),
  desvio: (
    <>
      <path d="M8 2v20" />
      <path d="M8 11l9 10" />
      <path d="M5 11h6" />
    </>
  ),
  senal: (
    <>
      <path d="M12 22V10" />
      <path d="M8.5 6.5a5 5 0 0 1 7 0" />
      <path d="M5.5 3.5a9 9 0 0 1 13 0" />
      <circle cx="12" cy="10" r="1.5" />
    </>
  ),
  brujula: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3v18" />
      <path d="M12 12l6 7" />
    </>
  ),
  plano: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <path d="M3 9h18M9 21V9" />
      <path d="M12 13l3 3 4-4" />
    </>
  ),
  herramienta: (
    <>
      <path d="M10 2h4v4h-4z" />
      <path d="M11 6h2v12h-2z" />
      <path d="M9 18h6l-1 4h-4z" />
      <path d="M8 10h8M8 14h8" />
    </>
  ),
  casco: (
    <>
      <path d="M3 17h18v2H3z" />
      <path d="M5 17a7 7 0 0 1 14 0" />
      <path d="M12 6v4" />
    </>
  ),
  hoja: (
    <>
      <path d="M5 19c0-9 6-14 15-15-1 9-6 15-15 15z" />
      <path d="M5 19l8-8" />
    </>
  ),
  escudo: (
    <>
      <path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  telefono: <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  correo: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 6l9 7 9-7" />
    </>
  ),
  ubicacion: (
    <>
      <path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  flecha: <path d="M5 12h14M13 6l6 6-6 6" />,
} satisfies Record<string, ReactNode>;

export type NombreIcono = keyof typeof trazos;

interface IconoProps {
  nombre: NombreIcono;
  tamano?: number;
  className?: string;
  /** Si se indica, el ícono deja de ser decorativo y se anuncia con este texto. */
  titulo?: string;
}

export default function Icono({ nombre, tamano = 24, className = '', titulo }: IconoProps) {
  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={titulo ? undefined : 'true'}
      role={titulo ? 'img' : undefined}
    >
      {titulo && <title>{titulo}</title>}
      {trazos[nombre]}
    </svg>
  );
}
