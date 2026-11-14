import { Link } from 'react-router-dom';
import Contenedor from './Contenedor';
import MotivoTrayectoria from './MotivoTrayectoria';
import type { Miga } from '../../types';
import styles from './EncabezadoPagina.module.css';

interface EncabezadoPaginaProps {
  titulo: string;
  subtitulo?: string;
  /** Ej.: [{ texto: 'Servicios', ruta: '/servicios' }, { texto: 'Actual' }] */
  migas?: Miga[];
}

// Banda de título para páginas internas, con migas de pan.
export default function EncabezadoPagina({ titulo, subtitulo, migas = [] }: EncabezadoPaginaProps) {
  return (
    <section className={styles.banda}>
      <MotivoTrayectoria className={styles.motivo} grosor={1.5} />
      <Contenedor>
        <nav aria-label="Migas de pan" className={styles.migas}>
          <ol>
            <li><Link to="/">Inicio</Link></li>
            {migas.map((m) => (
              <li key={m.texto}>
                {m.ruta ? <Link to={m.ruta}>{m.texto}</Link> : <span aria-current="page">{m.texto}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className={styles.titulo}>{titulo}</h1>
        {subtitulo && <p className={styles.subtitulo}>{subtitulo}</p>}
      </Contenedor>
    </section>
  );
}
