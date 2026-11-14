import Contenedor from '../components/ui/Contenedor';
import Boton from '../components/UI/Boton';
import useTituloPagina from '../hooks/useTituloPagina';
import styles from './Paginas.module.css';

export default function NoEncontrada() {
  useTituloPagina('Página no encontrada');
  return (
    <section className={styles.noEncontrada}>
      <Contenedor angosto>
        <p className={styles.codigo}>404</p>
        <h1>Página o Ruta no Encontrada</h1>
        <p>La página que busca no existe o fue movida.</p>
        <Boton a="/">Volver al inicio</Boton>
      </Contenedor>
    </section>
  );
}
