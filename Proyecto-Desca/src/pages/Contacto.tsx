import EncabezadoPagina from '../components/ui/EncabezadoPagina';
import Contenedor from '../components/ui/Contenedor';
import TituloSeccion from '../components/ui/TituloSeccion';
import Icono from '../components/ui/Icono';
import FormularioContacto from '../components/sections/FormularioContacto';
import useTituloPagina from '../hooks/useTituloPagina';
import { empresa } from '../data/empresa';
import type { NombreIcono } from '../components/ui/Icono';
import styles from './Paginas.module.css';

export default function Contacto() {
  useTituloPagina('Contacto');
  const { contacto } = empresa;

  const datos: { icono: NombreIcono; etiqueta: string; valor: string }[] = [
    { icono: 'ubicacion', etiqueta: 'Dirección', valor: contacto.direccion },
    { icono: 'telefono', etiqueta: 'Teléfono oficina', valor: contacto.telefono },
    { icono: 'telefono', etiqueta: 'Guardia operacional 24 h', valor: contacto.telefonoCampo },
    { icono: 'correo', etiqueta: 'Correo electrónico', valor: contacto.correo },
    { icono: 'reloj', etiqueta: 'Horario', valor: contacto.horario },
  ];

  return (
    <>
      <EncabezadoPagina
        titulo="Contacto"
        subtitulo="Escríbanos para solicitar una cotización o información sobre nuestros servicios."
        migas={[{ texto: 'Contacto' }]}
      />

      <section className="seccion">
        <Contenedor className={styles.dosColumnas}>
          <div>
            <TituloSeccion antetitulo="Escríbanos" titulo="Solicitud de información" />
            <FormularioContacto />
          </div>

          <aside>
            <ul className={styles.datosContacto}>
              {datos.map((d) => (
                <li key={d.etiqueta}>
                  <span className={styles.icono}><Icono nombre={d.icono} tamano={20} /></span>
                  <div>
                    <strong>{d.etiqueta}</strong>
                    <span>{d.valor}</span>
                  </div>
                </li>
              ))}
            </ul>
            {/* Reemplace "src" por el enlace de inserción real de Google Maps */}
            <iframe
              className={styles.mapa}
              title="Ubicación de DESCA"
              loading="lazy"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3926.6791007247075!2d-71.32582108931794!3d10.206693489867293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e89d190ac437a07%3A0x46b2b569f3464950!2sDesvios%20Controlados%20de%20Pozos%2C%20C.A.!5e0!3m2!1ses!2sve!4v1794798499167!5m2!1ses!2sve"
            />
          </aside>
        </Contenedor>
      </section>
    </>
  );
}
