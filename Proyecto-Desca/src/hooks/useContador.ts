import { useEffect, useRef, useState, type RefObject } from 'react';

// Anima un número de 0 al valor final cuando el elemento entra en pantalla.
export default function useContador<T extends HTMLElement = HTMLDivElement>(
  valorFinal: number,
  duracion = 1600
): [RefObject<T | null>, number] {
  const [valor, setValor] = useState(0);
  const ref = useRef<T>(null);
  const iniciado = useRef(false);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo) return;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting || iniciado.current) return;
        iniciado.current = true;
        const inicio = performance.now();
        const paso = (ahora: number) => {
          const progreso = Math.min((ahora - inicio) / duracion, 1);
          const suavizado = 1 - Math.pow(1 - progreso, 3);
          setValor(valorFinal * suavizado);
          if (progreso < 1) requestAnimationFrame(paso);
        };
        requestAnimationFrame(paso);
      },
      { threshold: 0.4 }
    );

    observador.observe(nodo);
    return () => observador.disconnect();
  }, [valorFinal, duracion]);

  return [ref, valor];
}
