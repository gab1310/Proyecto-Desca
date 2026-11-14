import './App.css'
import Inicio from './pages/Inicio'
import Nosotros from './pages/Nosotros'
import Servicios from './pages/Servicios'
import ServicioDetalle from './pages/ServicioDetalle'
import Proyectos from './pages/Proyectos'
import SeguridadSHA from './pages/SeguridadSHA'
import Contacto from './pages/Contacto'
import NoEncontrada from './pages/NoEncontrada'
import Layout from './components/Layout/Layout'
import  {Routes, Route}  from 'react-router-dom'
import './styles/global.css'
function App() {
  
  return (
   <Routes>
     <Route element={<Layout  />}>
        <Route index element={<Inicio />} />
        <Route path="nosotros" element={<Nosotros />} />
        <Route path="servicios" element={<Servicios />} />
        <Route path="servicios/:slug" element={<ServicioDetalle />} />
        <Route path="proyectos" element={<Proyectos />} />
        <Route path="seguridad" element={<SeguridadSHA />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="*" element={<NoEncontrada />} />
     </Route>
    </Routes>
  )
}

export default App
