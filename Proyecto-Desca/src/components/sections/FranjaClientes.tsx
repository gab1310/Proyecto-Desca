import Contenedor from '../ui/Contenedor';
import { clientes } from '../../data/empresa';
import styles from './FranjaClientes.module.css';

// Muestra nombres de clientes. Si obtienen autorización para usar logos,
// reemplace el <span> por <img> con los archivos en src/assets/clientes/.
export default function FranjaClientes() {
  return (
    <section className={styles.franja} aria-label="Clientes">
      <Contenedor className={styles.fila}>
        <span className={styles.titulo}>Han confiado en nosotros</span>
        <ul className={styles.lista}>
          {clientes.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </Contenedor>
    </section>
  );
}
