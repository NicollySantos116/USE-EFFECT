import { useState, useEffect } from "react";

export default function Cronometro() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    if (segundos === 10) {
      alert("Tempo limite atingido!");
      setSegundos(0);
    }
  }, [segundos]);

  return (
    <div>
      <h2>Segundos: {segundos}</h2>
      <button onClick={() => setSegundos(segundos + 1)}>
        Avançar 1s
      </button>
    </div>
  );
}