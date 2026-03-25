import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import Perfil from './components/Perfil'
import VisualizacionCursos from './components/VisualizacionCursos'
import { Registro } from './components/Registro'
import Busqueda from './components/Busqueda'
import { RegistroSistema } from './components/RegistroSistema'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>Hola, BIENVENIDO A MIS EJERCICIOS</h1>
    <h1>ROGER VALLADARES</h1>
    <Perfil props={{nombre: "Juan Juan Perez ", carrera: "Ingeniería en Sistemas", edad: 22, carnet: "20210001"}} />

    <VisualizacionCursos />
    <Registro />
    <Busqueda />
    <RegistroSistema />

  </StrictMode>,
)
