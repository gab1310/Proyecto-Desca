import { useMemo, useState } from 'react';
import EncabezadoPagina from '../components/UI/EncabezadoPagina';
import Contenedor from '../components/ui/Contenedor';
import TarjetaProyecto from '../components/ui/TarjetaProyecto';
import FranjaClientes from '../components/sections/FranjaClientes';
import LlamadoContacto from '../components/sections/LlamadoContacto';
import useTituloPagina from '../hooks/useTituloPagina';
import { proyectos, regiones } from '../data/proyectos';
import type { FiltroRegion } from '../types';
import styles from './Paginas.module.css';

export default function Proyectos() {
  useTituloPagina('Proyectos');
  const [region, setRegion] = useState<FiltroRegion>('Todas');

  const filtrados = useMemo(
    () => (region === 'Todas' ? proyectos : proyectos.filter((p) => p.region === region)),
    [region]
  );

  return (
    <>
      <EncabezadoPagina
        titulo="Proyectos"
        subtitulo="Experiencia comprobada en las principales cuencas petroleras del país."
        migas={[{ texto: 'Proyectos' }]}
      />

      <section className="seccion">
        <Contenedor>
          <div className={styles.filtros} role="group" aria-label="Filtrar por región">
            {regiones.map((r) => (
              <button
                key={r}
                className={`${styles.filtro} ${r === region ? styles.filtroActivo : ''}`}
                aria-pressed={r === region}
                onClick={() => setRegion(r)}
              >
                {r}
              </button>
            ))}
          </div>

          {filtrados.length ? (
            <div className={styles.grillaTarjetas}>
              {filtrados.map((p) => <TarjetaProyecto key={p.id} proyecto={p} />)}
            </div>
          ) : (
            <p className={styles.vacio}>No hay proyectos publicados para esta región.</p>
          )}
        </Contenedor>
      </section>

      <FranjaClientes />
      <LlamadoContacto />
    </>
  );
}
