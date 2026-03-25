import React from 'react'

const Perfil = ({props}) => {
    

  return (
    <div>
        <hr />
        <h2>PERFIL DE ESTUDIANTE</h2>
        <p>Nombre completo: {props.nombre}</p>
        <p>Carrera: {props.carrera}</p>
        <p>Edad: {props.edad}</p>
        <p>Carné: {props.carnet}</p>
    </div>
    
  )
}

export default Perfil