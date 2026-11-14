import Contenedor from '../ui/Contenedor';
import TituloSeccion from '../ui/TituloSeccion';
import Icono from '../ui/Icono';
import Boton from '../ui/Boton';
import type { NombreIcono } from '../ui/Icono';
import styles from './BandaSeguridad.module.css';

const pilares: { icono: NombreIcono; titulo: string; texto: string }[] = [
  { icono: 'casco', titulo: 'Seguridad', texto: 'Análisis de riesgos por tarea (ART), permisos de trabajo y charlas diarias en cada locación.' },
  { icono: 'escudo', titulo: 'Higiene ocupacional', texto: 'Cumplimiento de la LOPCYMAT, delegados de prevención y comité de seguridad y salud laboral.' },
  { icono: 'hoja', titulo: 'Ambiente', texto: 'Manejo responsable de desechos y fluidos de perforación, conforme a la normativa ambiental vigente.' },
];

export default function BandaSeguridad() {
  return (
    <section className="seccion seccion--oscura">
      <Contenedor>
        <TituloSeccion
          antetitulo="Seguridad, Higiene y Ambiente"
          titulo="La seguridad es el primer punto de cada trayectoria"
          descripcion="Nuestro sistema de gestión SHA protege a los trabajadores, a las comunidades y al ambiente en cada operación."
          claro
        />
        <div className={styles.grilla}>
          {pilares.map((p) => (
            <div key={p.titulo} className={styles.pilar}>
              <Icono nombre={p.icono} tamano={34} className={styles.icono} />
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </div>
          ))}
        </div>
        <Boton a="/seguridad" variante="claro">Nuestra política SHA</Boton>
      </Contenedor>
    </section>
  );
}
