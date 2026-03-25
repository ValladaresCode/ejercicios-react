import { useState } from "react";

const Busqueda = () => {
    const [Busqueda, setBusqueda] = useState("");
  return (
    <div>
        <hr />
        <h2>Busqueda</h2>
        <input type="text" placeholder="Buscar..."  value={Busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <p>Texto ingresado: <strong>{Busqueda}</strong></p>

    </div>

  )
}

export default Busqueda