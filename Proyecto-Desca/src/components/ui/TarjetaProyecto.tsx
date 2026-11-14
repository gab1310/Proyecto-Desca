import type { Proyecto } from '../../types';
import styles from './TarjetaProyecto.module.css';

export default function TarjetaProyecto({ proyecto }: { proyecto: Proyecto }) {
  return (
    <article className={styles.tarjeta}>
      <div className={styles.imagen}>
        {proyecto.imagen ? (
          <img src={proyecto.imagen} alt={proyecto.titulo} loading="lazy" />
        ) : (
          <span className={styles.sinImagen} aria-hidden="true">{proyecto.region}</span>
        )}
        <span className={styles.etiqueta}>{proyecto.servicio}</span>
      </div>
      <div className={styles.cuerpo}>
        <p className={styles.meta}>{proyecto.cliente} · {proyecto.region} · {proyecto.anio}</p>
        <h3 className={styles.titulo}>{proyecto.titulo}</h3>
        <p className={styles.resumen}>{proyecto.resumen}</p>
      </div>
    </article>
  );
}
