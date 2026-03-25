import { useState } from "react";

export const Registro = () => {

    const [Registro, setRegistro] = useState(0);

  return (
    <div>
        <hr />
        <h2>Registro: {Registro}</h2>

        <button onClick={() => setRegistro(Registro + 1)} >
            Incrementar
        </button>
        <button onClick={() => setRegistro(0)} >
            Reiniciar</button>
    </div>
  )
}