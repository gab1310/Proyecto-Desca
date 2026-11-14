import EncabezadoPagina from '../components/ui/EncabezadoPagina';
import Contenedor from '../components/ui/Contenedor';
import TituloSeccion from '../components/ui/TituloSeccion';
import BandaSeguridad from '../components/sections/BandaSeguridad';
import useTituloPagina from '../hooks/useTituloPagina';
import styles from './Paginas.module.css';

// ⚠ Ajustar la política con la versión aprobada por la gerencia de la empresa.
const compromisos = [
  'Identificar los peligros y evaluar los riesgos de cada actividad antes de ejecutarla.',
  'Cumplir con la LOPCYMAT, su reglamento, las normas COVENIN aplicables y los lineamientos SHA del cliente.',
  'Garantizar la participación de los delegados de prevención y del comité de seguridad y salud laboral.',
  'Dotar al personal del equipo de protección personal adecuado y capacitarlo de forma continua.',
  'Prevenir la contaminación mediante el manejo responsable de desechos y fluidos.',
  'Investigar todos los incidentes y accidentes para evitar que se repitan.',
];

export default function SeguridadSHA() {
  useTituloPagina('Seguridad, Higiene y Ambiente');
  return (
    <>
      <EncabezadoPagina
        titulo="Seguridad, Higiene y Ambiente"
        subtitulo="Trabajamos con la convicción de que todos los incidentes se pueden prevenir."
        migas={[{ texto: 'Seguridad (SHA)' }]}
      />

      <section className="seccion">
        <Contenedor className={styles.dosColumnas}>
          <div className={styles.prosa}>
            <TituloSeccion antetitulo="Política SHA" titulo="Nuestro compromiso" />
            <p>
              La alta dirección de DESCA asume la seguridad de sus trabajadores, contratistas y comunidades, así como
              la protección del ambiente, como valores no negociables en todas sus operaciones. Para ello nos
              comprometemos a:
            </p>
            <ul className={styles.lista} style={{ marginTop: '1.25rem' }}>
              {compromisos.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>

          <aside>
            <div className={styles.recuadro}>
              <h3>Programa de Seguridad y Salud en el Trabajo</h3>
              <p>Contamos con un programa registrado ante el INPSASEL, actualizado y divulgado a todo el personal.</p>
            </div>
            <div className={styles.recuadro}>
              <h3>Herramientas preventivas</h3>
              <ul className={styles.lista}>
                <li>Análisis de riesgo por tarea (ART)</li>
                <li>Permisos de trabajo</li>
                <li>Charlas de seguridad diarias</li>
                <li>Inspecciones planificadas</li>
                <li>Simulacros de emergencia</li>
              </ul>
            </div>
          </aside>
        </Contenedor>
      </section>

      <BandaSeguridad />
    </>
  );
}
