// Proyectos de referencia. ⚠ EJEMPLO: reemplazar con proyectos reales y autorizados por el cliente.
// "imagen" es opcional: coloque las fotos en src/assets/proyectos/ e impórtelas aquí.

import { REGIONES, type FiltroRegion, type Proyecto } from '../types';

export const regiones: FiltroRegion[] = ['Todas', ...REGIONES];

export const proyectos: Proyecto[] = [
  {
    id: 1,
    titulo: 'Campaña de pozos horizontales',
    cliente: 'PDVSA',
    region: 'Faja Petrolífera del Orinoco',
    anio: 2024,
    servicio: 'Perforación direccional',
    resumen: 'Perforación de pozos horizontales en macolla con secciones laterales en arena productora.',
  },
  {
    id: 2,
    titulo: 'Reactivación de pozos inactivos',
    cliente: 'Empresa mixta',
    region: 'Occidente',
    anio: 2023,
    servicio: 'Desvíos controlados',
    resumen: 'Desvíos con cuña desviadora en pozos revestidos del Lago de Maracaibo.',
  },
  {
    id: 3,
    titulo: 'Certificación de trayectorias',
    cliente: 'PDVSA',
    region: 'Oriente',
    anio: 2023,
    servicio: 'Surveys giroscópicos',
    resumen: 'Levantamiento giroscópico y análisis anticolisión en campo maduro.',
  },
  {
    id: 4,
    titulo: 'Pozos direccionales tipo S',
    cliente: 'Operadora privada',
    region: 'Occidente',
    anio: 2022,
    servicio: 'Registros MWD / LWD',
    resumen: 'Construcción de pozos tipo S con registros de rayos gamma en tiempo real.',
  },
  {
    id: 5,
    titulo: 'Soporte direccional en plataforma',
    cliente: 'Empresa mixta',
    region: 'Costa afuera',
    anio: 2022,
    servicio: 'Perforación direccional',
    resumen: 'Servicio direccional y MWD en pozos desde plataforma lacustre.',
  },
  {
    id: 6,
    titulo: 'Programa de ingeniería de pozos',
    cliente: 'PDVSA',
    region: 'Oriente',
    anio: 2021,
    servicio: 'Ingeniería y planificación',
    resumen: 'Elaboración de programas direccionales y simulaciones de torque y arrastre.',
  },
];
