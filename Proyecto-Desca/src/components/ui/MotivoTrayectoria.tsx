// Elemento gráfico de marca: el círculo con la cruz y la trayectoria desviada del logo.
// Se usa como marca de agua decorativa en el hero y en encabezados.
interface MotivoTrayectoriaProps {
  className?: string;
  color?: string;
  grosor?: number;
}

export default function MotivoTrayectoria({ className = '', color = 'currentColor', grosor = 2 }: MotivoTrayectoriaProps) {
  return (
    <svg viewBox="0 0 400 440" fill="none" stroke={color} strokeWidth={grosor} className={className} aria-hidden="true">
      <circle cx="200" cy="200" r="190" />
      <line x1="10" y1="200" x2="390" y2="200" />
      <line x1="200" y1="10" x2="200" y2="390" />
      {/* trayectoria desviada */}
      <line x1="200" y1="200" x2="400" y2="430" />
      {/* arco que marca el ángulo de desvío */}
      <path d="M200 255 A55 55 0 0 0 236 241" />
      {/* marcas de grados */}
      {Array.from({ length: 36 }).map((_, i) => {
        const a = (i * 10 * Math.PI) / 180;
        const r1 = i % 9 === 0 ? 172 : 180;
        return (
          <line
            key={i}
            x1={200 + Math.cos(a) * r1}
            y1={200 + Math.sin(a) * r1}
            x2={200 + Math.cos(a) * 190}
            y2={200 + Math.sin(a) * 190}
            strokeWidth={grosor * 0.6}
          />
        );
      })}
    </svg>
  );
}
