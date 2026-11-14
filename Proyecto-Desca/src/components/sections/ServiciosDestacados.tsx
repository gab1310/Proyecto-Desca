import Contenedor from '../ui/Contenedor';
import TituloSeccion from '../ui/TituloSeccion';
import TarjetaServicio from '../ui/TarjetaServicio';
import Boton from '../ui/Boton';
import { servicios } from '../../data/servicios';
import styles from './ServiciosDestacados.module.css';

export default function ServiciosDestacados({ limite = 6 }: { limite?: number }) {
  return (
    <section className="seccion">
      <Contenedor>
        <TituloSeccion
          antetitulo="Lo que hacemos"
          titulo="Servicios de perforación direccional"
          descripcion="Llevamos cada pozo a su objetivo con ingeniería propia, equipos de medición en tiempo real y personal de campo con experiencia en todas las cuencas del país."
          centrado
        />
        <div className={styles.grilla}>
          {servicios.slice(0, limite).map((s) => <TarjetaServicio key={s.slug} servicio={s} />)}
        </div>
        <div className={styles.pie}>
          <Boton a="/servicios" variante="secundario">Ver todos los servicios</Boton>
        </div>
      </Contenedor>
    </section>
  );
}
