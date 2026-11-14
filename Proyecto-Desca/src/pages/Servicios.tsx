import EncabezadoPagina from '../components/ui/EncabezadoPagina';
import Contenedor from '../components/ui/Contenedor';
import TarjetaServicio from '../components/ui/TarjetaServicio';
import LlamadoContacto from '../components/sections/LlamadoContacto';
import useTituloPagina from '../hooks/useTituloPagina';
import { servicios } from '../data/servicios';
import styles from './Paginas.module.css';

export default function Servicios() {
  useTituloPagina('Servicios');
  return (
    <>
      <EncabezadoPagina
        titulo="Servicios"
        subtitulo="Soluciones integrales de perforación direccional, desde la ingeniería del pozo hasta la certificación de su trayectoria."
        migas={[{ texto: 'Servicios' }]}
      />
      <section className="seccion">
        <Contenedor>
          <div className={styles.grillaTarjetas}>
            {servicios.map((s) => <TarjetaServicio key={s.slug} servicio={s} />)}
          </div>
        </Contenedor>
      </section>
      <LlamadoContacto />
    </>
  );
}
