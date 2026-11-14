import { Link } from 'react-router-dom';
import Contenedor from '../ui/Contenedor';
import Icono from '../ui/Icono';
import MotivoTrayectoria from '../ui/MotivoTrayectoria';
import { empresa } from '../../data/empresa';
import { menuPrincipal } from '../../data/navegacion';
import { servicios } from '../../data/servicios';
import styles from './PiePagina.module.css';

export default function PiePagina() {
  const { contacto } = empresa;
  const anio = new Date().getFullYear();

  return (
    <footer className={styles.pie}>
      <MotivoTrayectoria className={styles.motivo} grosor={1.2} />
      <Contenedor>
        <div className={styles.columnas}>
          <div>
            <p className={styles.marca}>DESCA</p>
            <p className={styles.subMarca}>{empresa.nombreCompleto}</p>
            <p className={styles.texto}>{empresa.descripcionCorta}</p>
          </div>

          <div>
            <h3 className={styles.tituloCol}>Empresa</h3>
            <ul className={styles.lista}>
              {menuPrincipal.map((m) => (
                <li key={m.ruta}><Link to={m.ruta}>{m.texto}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.tituloCol}>Servicios</h3>
            <ul className={styles.lista}>
              {servicios.map((s) => (
                <li key={s.slug}><Link to={`/servicios/${s.slug}`}>{s.titulo}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.tituloCol}>Contacto</h3>
            <ul className={styles.contacto}>
              <li><Icono nombre="ubicacion" tamano={18} /> <span>{contacto.direccion}</span></li>
              <li><Icono nombre="telefono" tamano={18} /> <span>{contacto.telefono}</span></li>
              <li><Icono nombre="correo" tamano={18} /> <span>{contacto.correo}</span></li>
              <li><Icono nombre="reloj" tamano={18} /> <span>{contacto.horario}</span></li>
            </ul>
          </div>
        </div>

        <div className={styles.legal}>
          <span>© {anio} {empresa.nombreCompleto} RIF: {empresa.rif}. Todos los derechos reservados.</span>
          <span>Hecho en Venezuela</span>
        </div>
      </Contenedor>
    </footer>
  );
}
