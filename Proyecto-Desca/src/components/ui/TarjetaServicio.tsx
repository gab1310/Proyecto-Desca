import { Link } from 'react-router-dom';
import Icono from './Icono';
import type { Servicio } from '../../types';
import styles from './TarjetaServicio.module.css';

export default function TarjetaServicio({ servicio }: { servicio: Servicio }) {
  return (
    <article className={styles.tarjeta}>
      <span className={styles.icono}>
        <Icono nombre={servicio.icono} tamano={30} />
      </span>
      <h3 className={styles.titulo}>{servicio.titulo}</h3>
      <p className={styles.resumen}>{servicio.resumen}</p>
      <Link to={`/servicios/${servicio.slug}`} className={styles.enlace}>
        Ver servicio <Icono nombre="flecha" tamano={16} />
      </Link>
    </article>
  );
}
