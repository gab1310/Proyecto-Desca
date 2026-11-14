import Contenedor from '../ui/Contenedor';
import Boton from '../ui/Boton';
import { empresa } from '../../data/empresa';
import styles from './LlamadoContacto.module.css';

interface LlamadoContactoProps {
  titulo?: string;
  texto?: string;
}

export default function LlamadoContacto({
  titulo = '¿Tiene un pozo por planificar?',
  texto = 'Nuestro equipo de ingeniería le prepara una propuesta técnica y económica a la medida de su campaña.',
}: LlamadoContactoProps) {
  return (
    <section className={styles.banda}>
      <Contenedor className={styles.fila}>
        <div>
          <h2 className={styles.titulo}>{titulo}</h2>
          <p className={styles.texto}>{texto}</p>
        </div>
        <div className={styles.acciones}>
          <Boton a="/contacto" variante="claro">Solicitar cotización</Boton>
          <a href={`tel:${empresa.contacto.telefonoCampo.replace(/\s|-/g, '')}`} className={styles.tel}>
            Guardia operacional: {empresa.contacto.telefonoCampo}
          </a>
        </div>
      </Contenedor>
    </section>
  );
}
