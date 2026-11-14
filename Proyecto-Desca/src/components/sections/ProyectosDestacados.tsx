import Contenedor from '../ui/Contenedor';
import TituloSeccion from '../ui/TituloSeccion';
import TarjetaProyecto from '../ui/TarjetaProyecto';
import Boton from '../ui/Boton';
import { proyectos } from '../../data/proyectos';
import styles from './ProyectosDestacados.module.css';

export default function ProyectosDestacados() {
  return (
    <section className="seccion">
      <Contenedor>
        <div className={styles.cabecera}>
          <TituloSeccion antetitulo="Experiencia" titulo="Proyectos recientes" />
          <Boton a="/proyectos" variante="secundario">Ver todos</Boton>
        </div>
        <div className={styles.grilla}>
          {proyectos.slice(0, 3).map((p) => <TarjetaProyecto key={p.id} proyecto={p} />)}
        </div>
      </Contenedor>
    </section>
  );
}
