import { useState, useEffect, use } from "react";

export const RegistroSistema = () => {

    const [contador, setContador] = useState(0);
    useEffect(() => {
        console.log("Componente se registro");
    }, [contador])


  return (
    <div>
        <hr />
        <h2>useEffect: Registro de Sistema</h2>
        <p>Este es un ejemplo de cómo usar useEffect para registrar acciones en el sistema. solo en consola</p>
        <p>Contador de registros: {contador}</p>
        <button onClick={() => setContador(contador + 1)}>
            Cambiar estado</button>
    </div>
  )
}