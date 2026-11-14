import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Contenedor from '../ui/Contenedor';
import Boton from '../ui/Boton';
import { menuPrincipal } from '../../data/navegacion';
import logo from '../../assets/logo-desca.png';
import styles from './Encabezado.module.css';

export default function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const [conSombra, setConSombra] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setAbierto(false), [pathname]);

  useEffect(() => {
    const alDesplazar = () => setConSombra(window.scrollY > 10);
    window.addEventListener('scroll', alDesplazar, { passive: true });
    return () => window.removeEventListener('scroll', alDesplazar);
  }, []);

  return (
    <header className={`${styles.encabezado} ${conSombra ? styles.sombra : ''}`}>
      <Contenedor className={styles.fila}>
        <Link to="/" className={styles.marca} aria-label="DESCA, ir al inicio">
          <img src={logo} alt="" className={styles.logo} />
          <span className={styles.nombre}>
            <strong>DESCA</strong>
            <small>Desvíos Controlados, C.A.</small>
          </span>
        </Link>

        <button
          className={styles.hamburguesa}
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto((v) => !v)}
        >
          <span className="sr-only">{abierto ? 'Cerrar menú' : 'Abrir menú'}</span>
          <span className={styles.barras} data-abierto={abierto} />
        </button>

        <nav id="menu-principal" className={`${styles.nav} ${abierto ? styles.navAbierto : ''}`} aria-label="Principal">
          <ul>
            {menuPrincipal.map((item) => (
              <li key={item.ruta}>
                <NavLink
                  to={item.ruta}
                  end={item.ruta === '/'}
                  className={({ isActive }) => `${styles.enlace} ${isActive ? styles.activo : ''}`}
                >
                  {item.texto}
                </NavLink>
              </li>
            ))}
          </ul>
          <Boton a="/contacto" className={styles.cta}>Solicitar cotización</Boton>
        </nav>
      </Contenedor>
    </header>
  );
}
