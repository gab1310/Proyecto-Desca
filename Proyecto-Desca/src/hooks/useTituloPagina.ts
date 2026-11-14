import { useEffect } from 'react';

export default function useTituloPagina(titulo?: string): void {
  useEffect(() => {
    document.title = titulo ? `${titulo} | DESCA` : 'DESCA | Desvíos Controlados';
  }, [titulo]);
}
