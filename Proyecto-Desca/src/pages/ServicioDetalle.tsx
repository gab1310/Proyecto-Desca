import { Link, useParams } from 'react-router-dom';
import EncabezadoPagina from '../components/ui/EncabezadoPagina';
import Contenedor from '../components/ui/Contenedor';
import Icono from '../components/ui/Icono';
import Boton from '../components/ui/Boton';
import LlamadoContacto from '../components/sections/LlamadoContacto';
import NoEncontrada from './NoEncontrada';
import useTituloPagina from '../hooks/useTituloPagina';
import { buscarServicio, servicios } from '../data/servicios';
import styles from './Paginas.module.css';

export default function ServicioDetalle() {
  const { slug } = useParams();
  const servicio = buscarServicio(slug);
  useTituloPagina(servicio?.titulo ?? 'Servicio no encontrado');

  if (!servicio) return <NoEncontrada />;

  const otros = servicios.filter((s) => s.slug !== slug);

  return (
    <>
      <EncabezadoPagina
        titulo={servicio.titulo}
        subtitulo={servicio.resumen}
        migas={[{ texto: 'Servicios', ruta: '/servicios' }, { texto: servicio.titulo }]}
      />

      <section className="seccion">
        <Contenedor className={styles.dosColumnas}>
          <div className={styles.prosa}>
            <p>{servicio.descripcion}</p>
            <h3>Alcance del servicio</h3>
            <ul className={styles.lista}>
              {servicio.alcance.map((a) => <li key={a}>{a}</li>)}
            </ul>
            <div style={{ marginTop: '2rem' }}>
              <Boton a="/contacto">Solicitar este servicio</Boton>
            </div>
          </div>

          <aside className={styles.recuadro}>
            <h3>Otros servicios</h3>
            <ul className={styles.lista}>
              {otros.map((s) => (
                <li key={s.slug}>
                  <Link to={`/servicios/${s.slug}`}>{s.titulo}</Link>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <Icono nombre="flecha" tamano={16} />
              <Link to="/servicios">Volver al catálogo</Link>
            </p>
          </aside>
        </Contenedor>
      </section>

      <LlamadoContacto />
    </>
  );
}
