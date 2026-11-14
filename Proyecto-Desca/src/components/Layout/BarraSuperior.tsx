import Contenedor from '../ui/Contenedor';
import Icono from '../ui/Icono';
import { empresa } from '../../data/empresa';
import styles from './BarraSuperior.module.css';

// Franja superior típica de sitios petroleros: contacto rápido y RIF.
export default function BarraSuperior() {
  const { contacto, rif } = empresa;
  return (
    <div className={styles.barra}>
      <Contenedor className={styles.fila}>
        <ul className={styles.datos}>
          <li><Icono nombre="telefono" tamano={14} /> <a href={`tel:${contacto.telefono.replace(/\s|-/g, '')}`}>{contacto.telefono}</a></li>
          <li><Icono nombre="correo" tamano={14} /> <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a></li>
          <li className={styles.ocultarMovil}><Icono nombre="reloj" tamano={14} /> {contacto.horario}</li>
        </ul>
        <span className={styles.rif}>RIF: {rif}</span>
      </Contenedor>
    </div>
  );
}
