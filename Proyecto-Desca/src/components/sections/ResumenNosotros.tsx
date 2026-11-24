import Contenedor from '../ui/Contenedor';
import TituloSeccion from '../ui/TituloSeccion';
import Boton from '../ui/Boton';
import imagen from '../../assets/ImagenPozoProduccion.jpg';
import styles from './ResumenNosotros.module.css';

const puntos = [
  'Personal direccional certificado y con experiencia en campo',
  'Ingeniería y planificación de pozos con software especializado',
  'Taller propio de mantenimiento de herramientas de fondo',
  'Guardia operacional las 24 horas, los 365 días del año',
];

export default function ResumenNosotros() {
  return (
    <section className="seccion seccion--suave">
      <Contenedor className={styles.grilla}>
        <div className={styles.visual}>
          <div className={styles.marco}>
            <img src={imagen} alt="Logo de DESCA"/>
          </div>
          {/* ⚠ EJEMPLO: confirmar este dato antes de publicar */}
          <div className={styles.sello}>
            <strong>100%</strong>
            <span>Capital venezolano</span>
          </div>
        </div>

        <div>
          <TituloSeccion
            antetitulo="Quiénes somos"
            titulo="Una Empresa Venezolana que provee Datos Precisos y Confiables para la Perforación Direccional de Pozos"
          />
          <p className={styles.texto}>
            DESCA nació en el occidente del país para brindar a PDVSA y a las operadoras del sector un servicio
            direccional confiable, con talento local y estándares internacionales. Así como la trayectoria de un pozo,
            nuestro crecimiento ha sido planificado grado a grado.
          </p>
          <ul className={styles.lista}>
            {puntos.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <Boton a="/nosotros">Conozca la empresa</Boton>
        </div>
      </Contenedor>
    </section>
  );
}
