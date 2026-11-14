import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import BarraSuperior from './BarraSuperior';
import Encabezado from './Encabezado';
import PiePagina from './PiePagina';

export default function Layout() {
  const { pathname } = useLocation();

  // Volver arriba al cambiar de página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a href="#contenido" className="sr-only">Saltar al contenido</a>
      <BarraSuperior />
      <Encabezado />
      <main id="contenido">
        <Outlet />
      </main>
      <PiePagina />
    </>
  );
}
