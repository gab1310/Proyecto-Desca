import Contenedor from '../ui/Contenedor';
import Boton from '../ui/Boton';
import MotivoTrayectoria from '../ui/MotivoTrayectoria';
import { empresa } from '../../data/empresa';
import styles from './Hero.module.css';

// Para usar una foto de taladro de fondo, colóquela en src/assets/hero-taladro.jpg,
// impórtela y pásela en style={{ '--hero-foto': `url(${foto})` }}.
export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.capa} aria-hidden="true" />
      <MotivoTrayectoria className={styles.motivo} grosor={1.6} />
      <Contenedor className={styles.contenido}>
        <span className={styles.antetitulo}>Contratista de servicios petroleros</span>
        <h1 className={styles.titulo}>
          Perforación direccional y <em>desvíos controlados</em> para la industria petrolera venezolana
        </h1>
        <p className={styles.texto}>{empresa.descripcionCorta}</p>
        <div className={styles.acciones}>
          <Boton a="/servicios">Nuestros servicios</Boton>
          <Boton a="/contacto" variante="claro">Contáctenos</Boton>
        </div>
      </Contenedor>
    </section>
  );
}
