import EncabezadoPagina from '../components/ui/EncabezadoPagina';
import Contenedor from '../components/ui/Contenedor';
import TituloSeccion from '../components/ui/TituloSeccion';
import BarraCifras from '../components/sections/BarraCifras';
import LlamadoContacto from '../components/sections/LlamadoContacto';
import useTituloPagina from '../hooks/useTituloPagina';
import { valores } from '../data/empresa';
import styles from './Paginas.module.css';

// ⚠ Textos de ejemplo: ajustar con la reseña histórica real de la empresa.
export default function Nosotros() {
  useTituloPagina('Nosotros');
  return (
    <>
      <EncabezadoPagina
        titulo="Nosotros"
        subtitulo="Más de dos décadas guiando pozos hacia su objetivo en las cuencas petroleras de Venezuela."
        migas={[{ texto: 'Nosotros' }]}
      />

      <section className="seccion">
        <Contenedor className={styles.dosColumnas}>
          <div className={styles.prosa}>
            <TituloSeccion antetitulo="Reseña histórica" titulo="Nuestra trayectoria" />
            <p>
              DESCA, Desvíos Controlados, C.A. es una empresa venezolana de servicios petroleros especializada en
              perforación direccional, desvíos de pozos y registros de medición durante la perforación.
            </p>
            <p>
              Desde nuestros inicios hemos acompañado a PDVSA y a sus empresas mixtas en campañas de perforación
              en tierra, lago y costa afuera, consolidando un equipo humano formado en las principales regiones
              petroleras del país.
            </p>
            <h3>Misión</h3>
            <p>
              Prestar servicios de perforación direccional seguros, precisos y oportunos, que permitan a nuestros
              clientes alcanzar sus objetivos de producción, con personal calificado y respeto por el ambiente.
            </p>
            <h3>Visión</h3>
            <p>
              Ser la empresa venezolana de referencia en servicios direccionales, reconocida por su excelencia técnica,
              su desempeño en seguridad y su aporte al desarrollo del talento nacional.
            </p>
          </div>

          <aside>
            <div className={styles.recuadro}>
              <h3>Datos de la empresa</h3>
              <ul className={styles.lista}>
                <li>Razón social: Desvíos Controlados, C.A.</li>
                <li>Sede principal: Maracaibo, estado Zulia</li>
                <li>Inscrita en el Registro Nacional de Contratistas (RNC)</li>
                <li>Sistema de gestión SHA conforme a la LOPCYMAT</li>
              </ul>
            </div>
            <div className={styles.recuadro}>
              <h3>Regiones operacionales</h3>
              <ul className={styles.lista}>
                <li>Occidente (Zulia, Falcón)</li>
                <li>Oriente (Monagas, Anzoátegui)</li>
                <li>Faja Petrolífera del Orinoco</li>
                <li>Lago de Maracaibo y costa afuera</li>
              </ul>
            </div>
          </aside>
        </Contenedor>
      </section>

      <BarraCifras />

      <section className="seccion">
        <Contenedor>
          <TituloSeccion antetitulo="Lo que nos guía" titulo="Nuestros valores" centrado />
          <div className={styles.grillaValores}>
            {valores.map((v) => (
              <div key={v.titulo} className={styles.valor}>
                <h3>{v.titulo}</h3>
                <p>{v.texto}</p>
              </div>
            ))}
          </div>
        </Contenedor>
      </section>

      <LlamadoContacto />
    </>
  );
}
