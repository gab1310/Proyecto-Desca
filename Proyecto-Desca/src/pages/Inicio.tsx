import Hero from '../components/sections/Hero';
import BarraCifras from '../components/sections/BarraCifras';
import ServiciosDestacados from '../components/sections/ServiciosDestacados';
import ResumenNosotros from '../components/sections/ResumenNosotros';
import BandaSeguridad from '../components/sections/BandaSeguridad';
import ProyectosDestacados from '../components/sections/ProyectosDestacados';
import FranjaClientes from '../components/sections/FranjaClientes';
import LlamadoContacto from '../components/sections/LlamadoContacto';
import useTituloPagina from '../hooks/useTituloPagina';

export default function Inicio() {
  useTituloPagina();
  return (
    <>
      <Hero />
      <BarraCifras />
      <ServiciosDestacados />
      <ResumenNosotros />
      <BandaSeguridad />
      <ProyectosDestacados />
      <FranjaClientes />
      <LlamadoContacto />
    </>
  );
}
