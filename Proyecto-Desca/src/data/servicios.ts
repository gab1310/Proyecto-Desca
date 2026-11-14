import type { Servicio } from '../types';

// Catálogo de servicios. "icono" corresponde a una clave de components/ui/Icono.jsx

export const servicios: Servicio[] = [
  {
    slug: 'perforacion-direccional',
    titulo: 'Perforación direccional',
    icono: 'trayectoria',
    resumen: 'Construcción de pozos direccionales tipo J, S y horizontales hasta el objetivo geológico.',
    descripcion:
      'Diseñamos y ejecutamos la trayectoria del pozo desde el punto de arranque (KOP) hasta la profundidad final, controlando inclinación y azimut en tiempo real para alcanzar el yacimiento con la menor tortuosidad posible.',
    alcance: [
      'Pozos tipo J, S y horizontales',
      'Control de inclinación y azimut en tiempo real',
      'Motores de fondo y ensamblajes direccionales',
      'Seguimiento de trayectoria 24 horas',
    ],
  },
  {
    slug: 'desvios-controlados',
    titulo: 'Desvíos controlados (sidetrack)',
    icono: 'desvio',
    resumen: 'Reentradas y desvíos de pozos existentes para recuperar producción o sortear pescados.',
    descripcion:
      'Ejecutamos desvíos desde tapones de cemento o con cuña desviadora (whipstock) en hoyo abierto o revestido, para reactivar pozos inactivos, evadir obstrucciones o redirigir el pozo hacia nuevas arenas productoras.',
    alcance: [
      'Desvíos sobre tapón de cemento',
      'Apertura de ventanas con cuña desviadora',
      'Reentradas en pozos inactivos',
      'Pozos multilaterales',
    ],
  },
  {
    slug: 'registros-mwd',
    titulo: 'Registros MWD / LWD',
    icono: 'senal',
    resumen: 'Medición mientras se perfora: datos direccionales y de formación transmitidos a superficie.',
    descripcion:
      'Equipos de medición durante la perforación que transmiten inclinación, azimut, cara de herramienta y parámetros de formación, permitiendo tomar decisiones geológicas y de ingeniería sin detener la operación.',
    alcance: [
      'Telemetría por pulso de lodo',
      'Rayos gamma en tiempo real',
      'Cara de herramienta (toolface) magnética y gravitacional',
      'Reportes diarios de perforación',
    ],
  },
  {
    slug: 'surveys-giroscopicos',
    titulo: 'Surveys giroscópicos',
    icono: 'brujula',
    resumen: 'Levantamiento de trayectoria en zonas con interferencia magnética o pozos revestidos.',
    descripcion:
      'Toma de registros de desviación con herramientas giroscópicas para certificar la posición real del pozo, evaluar riesgo de colisión en macollas y cumplir con los requisitos de los entes reguladores.',
    alcance: [
      'Giroscopios de lectura continua',
      'Análisis anticolisión en macollas',
      'Certificación de trayectoria',
      'Corrección de interferencia magnética',
    ],
  },
  {
    slug: 'ingenieria-planificacion',
    titulo: 'Ingeniería y planificación de pozos',
    icono: 'plano',
    resumen: 'Diseño de trayectorias, análisis de torque y arrastre e hidráulica antes de perforar.',
    descripcion:
      'Nuestro departamento de ingeniería elabora el programa direccional de cada pozo: diseño de trayectoria, simulación de torque y arrastre, hidráulica, selección de ensamblajes de fondo y análisis anticolisión.',
    alcance: [
      'Programas direccionales',
      'Simulación de torque y arrastre',
      'Selección de BHA',
      'Análisis anticolisión',
    ],
  },
  {
    slug: 'alquiler-herramientas',
    titulo: 'Alquiler de herramientas de fondo',
    icono: 'herramienta',
    resumen: 'Motores de fondo, martillos, estabilizadores y herramientas de pesca con mantenimiento propio.',
    descripcion:
      'Contamos con taller propio para la inspección y mantenimiento de herramientas, garantizando disponibilidad y confiabilidad de los equipos en campo.',
    alcance: [
      'Motores de fondo de varios diámetros',
      'Estabilizadores y portamechas no magnéticos',
      'Martillos de perforación',
      'Inspección y mantenimiento en taller propio',
    ],
  },
];

export const buscarServicio = (slug: string | undefined): Servicio | undefined =>
  servicios.find((s) => s.slug === slug);
