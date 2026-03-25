import React from 'react'
import Cursos from './Cursos.jsx'

const VisualizacionCursos = () => {
  return (
    <div>
      <Cursos props={{nombre: "Matemáticas", docente: "Dr. García", horario: "Lunes y Miércoles 8:00-10:00"}} />
      <Cursos props={{nombre: "Física", docente: "Prof. López", horario: "Martes y Jueves 10:00-12:00"}} />
    </div>
  )
}

export default VisualizacionCursos