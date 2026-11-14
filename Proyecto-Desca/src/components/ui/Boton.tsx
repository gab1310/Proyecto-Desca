import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './Boton.module.css';

export type VarianteBoton = 'primario' | 'secundario' | 'claro';

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Ruta interna: si se indica, se renderiza un <Link> en lugar de <button>. */
  a?: string;
  variante?: VarianteBoton;
  children: ReactNode;
}

export default function Boton({ a, variante = 'primario', children, className = '', ...props }: BotonProps) {
  const clases = `${styles.boton} ${styles[variante]} ${className}`;
  if (a) {
    return (
      <Link to={a} className={clases}>
        {children}
      </Link>
    );
  }
  return (
    <button className={clases} {...props}>
      {children}
    </button>
  );
}
