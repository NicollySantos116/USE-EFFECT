import { useState, useEffect } from "react";

export default function ContadorTitulos() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    alert("Sistema de contagem iniciado");
  }, []);

  useEffect(() => {
    document.title = `Contagem: ${contador}`;
  }, [contador]);

  return (
    <div>
      <h2>Contador: {contador}</h2>
      <button onClick={() => setContador(contador + 1)}>
        Incrementar
      </button>
    </div>
  );
}