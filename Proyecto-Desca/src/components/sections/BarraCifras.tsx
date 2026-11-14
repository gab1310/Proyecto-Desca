import Contenedor from '../ui/Contenedor';
import useContador from '../../hooks/useContador';
import { cifras } from '../../data/empresa';
import type { Cifra as DatosCifra } from '../../types';
import styles from './BarraCifras.module.css';

function Cifra({ valor, sufijo, etiqueta, decimales = 0 }: DatosCifra) {
  const [ref, actual] = useContador<HTMLDivElement>(valor);
  return (
    <div className={styles.cifra} ref={ref}>
      <span className={styles.valor}>
        {actual.toLocaleString('es-VE', { minimumFractionDigits: decimales, maximumFractionDigits: decimales })}
        {sufijo}
      </span>
      <span className={styles.etiqueta}>{etiqueta}</span>
    </div>
  );
}

export default function BarraCifras() {
  return (
    <section className={styles.barra} aria-label="Cifras de la empresa">
      <Contenedor className={styles.grilla}>
        {cifras.map((c) => <Cifra key={c.etiqueta} {...c} />)}
      </Contenedor>
    </section>
  );
}
