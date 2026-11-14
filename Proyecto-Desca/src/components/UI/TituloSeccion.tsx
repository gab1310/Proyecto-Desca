import styles from './TituloSeccion.module.css';

// Título con antetítulo y la línea en ángulo del logo como detalle.
interface TituloSeccionProps {
  antetitulo?: string;
  titulo: string;
  descripcion?: string;
  centrado?: boolean;
  claro?: boolean;
}

export default function TituloSeccion({ antetitulo, titulo, descripcion, centrado = false, claro = false }: TituloSeccionProps) {
  return (
    <header className={`${styles.encabezado} ${centrado ? styles.centrado : ''} ${claro ? styles.claro : ''}`}>
      {antetitulo && <span className={styles.antetitulo}>{antetitulo}</span>}
      <h2 className={styles.titulo}>{titulo}</h2>
      <span className={styles.linea} aria-hidden="true" />
      {descripcion && <p className={styles.descripcion}>{descripcion}</p>}
    </header>
  );
}
