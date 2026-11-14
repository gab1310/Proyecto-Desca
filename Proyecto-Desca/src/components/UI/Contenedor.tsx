import type { ReactNode } from 'react';
import styles from './Contenedor.module.css';

interface ContenedorProps {
  children: ReactNode;
  angosto?: boolean;
  className?: string;
}

export default function Contenedor({ children, angosto = false, className = '' }: ContenedorProps) {
  return (
    <div className={`${styles.contenedor} ${angosto ? styles.angosto : ''} ${className}`}>
      {children}
    </div>
  );
}
