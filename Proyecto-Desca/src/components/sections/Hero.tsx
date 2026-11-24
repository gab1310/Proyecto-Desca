import Contenedor from '../ui/Contenedor';
import { useState, useEffect } from 'react';
import Boton from '../ui/Boton';
import MotivoTrayectoria from '../ui/MotivoTrayectoria';
import { empresa } from '../../data/empresa';
import styles from './Hero.module.css';
import { imagenesHero } from '../../data/hero';

// Para usar una foto de taladro de fondo, colóquela en src/assets/hero-taladro.jpg,
// impórtela y pásela en style={{ '--hero-foto': `url(${foto})` }}.

const INTERVALO_MS = 6000

export default function Hero() {
   const [actual, setActual] = useState(0);
   const total = imagenesHero.length;

   useEffect(() => {
    if (total < 2) return;

    // Respeta a quien desactivó las animaciones en su sistema
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let id: number | undefined;

  const detener = () => {
    if (id !== undefined) window.clearInterval(id);
    id = undefined;
  };

  const iniciar = () => {
    detener();
    // Avanza en bucle: 0 → 1 → 2 → ... → última → 0 → 1 ...
    id = window.setInterval(() => setActual((i) => (i + 1) % total), INTERVALO_MS);
  };

  // Pausa en segundo plano y reanuda al volver a la pestaña
  const alCambiarVisibilidad = () => (document.hidden ? detener() : iniciar());

  iniciar();
  document.addEventListener('visibilitychange', alCambiarVisibilidad);

  return () => {
    detener();
    document.removeEventListener('visibilitychange', alCambiarVisibilidad);
  };
}, [actual, total]);


  return (
    <section className={styles.hero}>
      {/* Fotos de fondo con transición */}
      <div className={styles.fondos} aria-hidden="true">
        {imagenesHero.map((src, i) => (
          <div
            key={src}
            className={`${styles.fondo} ${i === actual ? styles.activo : ''}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
      </div>

      <div className={styles.capa} aria-hidden="true" />
      <MotivoTrayectoria className={styles.motivo} grosor={1.6} />

      <Contenedor className={styles.contenido}>
        <span className={styles.antetitulo}>Contratista de servicios petroleros</span>
        <h1 className={styles.titulo}>
          Perforación direccional y <em>desvíos controlados</em> para la industria petrolera venezolana
        </h1>
        <p className={styles.texto}>{empresa.descripcionCorta}</p>
        <div className={styles.acciones}>
          <Boton a="/servicios">Nuestros servicios</Boton>
          <Boton a="/contacto" variante="claro">Contáctenos</Boton>
        </div>

        {total > 1 && (
          <div className={styles.indicadores} role="group" aria-label="Cambiar imagen de fondo">
            {imagenesHero.map((src, i) => (
              <button
                key={src}
                type="button"
                className={`${styles.punto} ${i === actual ? styles.puntoActivo : ''}`}
                aria-label={`Ver imagen ${i + 1} de ${total}`}
                aria-current={i === actual}
                onClick={() => setActual(i)}
              />
            ))}
          </div>
        )}
      </Contenedor>
    </section>
  );
}
