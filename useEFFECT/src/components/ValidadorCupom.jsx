import { useState, useEffect } from "react";

export default function ValidadorCupom() {
  const [cupom, setCupom] = useState("");

  useEffect(() => {
    if (cupom === "PROMO10") {
      alert("Cupom aplicado com sucesso!");
    }
  }, [cupom]);

  return (
    <div>
      <input
        type="text"
        placeholder="Digite o cupom"
        value={cupom}
        onChange={(e) => setCupom(e.target.value)}
      />
    </div>
  );
}