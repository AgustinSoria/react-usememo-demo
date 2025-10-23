import { useState, useMemo } from "react";

const slowFactorial = (n) => {
  console.log("⚙️ Calculando factorial de", n, "(con useMemo)");
  let result = 1;
  for (let i = 1; i <= n; i++) {
    // simulamos una tarea pesada
    for (let j = 0; j < 10000000; j++) {}
    result *= i;
  }
  return result;
};

const WithUseMemo = () => {
  const [number, setNumber] = useState(5);
  const [text, setText] = useState("");

  const factorial = useMemo(() => slowFactorial(number), [number]);

  console.log("🎨 Render del componente WithUseMemo");

  return (
    <div
      style={{
        background: "#dcfce7",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ color: "#166534" }}>✅ Con useMemo</h3>
      <p style={{ color: "#64748b" }}>
        Solo recalcula el factorial cuando cambia el número.
      </p>
      <label>
        Número:
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(Number(e.target.value))}
          style={{
            padding: "6px",
            marginLeft: "8px",
            borderRadius: "6px",
            border: "1px solid #e2e8f0",
          }}
        />
      </label>
      <p>Resultado: {factorial}</p>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribí algo..."
        style={{
          padding: "6px",
          width: "100%",
          borderRadius: "6px",
          border: "1px solid #e2e8f0",
        }}
      />
    </div>
  );
};

export default WithUseMemo;
