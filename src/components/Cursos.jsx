import React from 'react'

const Cursos = ({props}) => {
  return (
    <div>
      <hr />
      <h2>CURSOS</h2>
      <p>Nombre del curso: {props.nombre}</p>
      <p>Docente: {props.docente}</p>
      <p>Horario: {props.horario}</p>
    </div>
  )
}

export default Cursos