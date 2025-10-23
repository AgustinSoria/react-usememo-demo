import { useState, useMemo } from 'react';

const FormUseMemo = () => {
    const [number, setNumber] = useState(0);
    const [text, setText] = useState("");

    const [cantidad, setCantidad] = useState(0);
    const [precio, setPrecio] = useState(150);
    const [observaciones, setObservaciones] = useState("")


    console.log("🎨 Render del componente FormUseMemo");

const slowFactorial = (n) => {
    let result = 1;
    for (let i = 1; i<= n; i++) {
        for (let j = 0; j < 1000000; j++) {}
        result *= i;
    }
    console.log("se ejecuto el calculo factorial");
    return result;
};

const factorial = useMemo(()=> slowFactorial(number), [number]);


// calculo de cotizacion

const subtotal = useMemo(() => {
    console.log("💰 Recalculando subtotal...");
    return cantidad * precio;
  }, [cantidad, precio]);

const iva = useMemo(() => subtotal * 0.21, [subtotal]);
const total = useMemo(() => subtotal + iva, [subtotal, iva]);


return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "20px",
        background: "linear-gradient(135deg, #f8fafc, #e2e8f0)",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ marginBottom: "0", color: "#334155" }}>🧮 useMemo Demo</h3>
      <p style={{ color: "#64748b" }}>
        Este componente combina un cálculo pesado (factorial) y una nota de pedido optimizada con
        <code style={{ background: "#e2e8f0", padding: "2px 4px", borderRadius: "6px" }}> useMemo </code>.
      </p>

      {/* FACTORIAL */}
      <div
        style={{
          background: "white",
          padding: "15px",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        }}
      >
        <h4 style={{ marginBottom: "10px" }}>Cálculo de Factorial (pesado)</h4>
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(Number(e.target.value))}
          placeholder="Número"
          style={{
            padding: "8px",
            width: "100%",
            marginBottom: "10px",
            border: "1px solid #cbd5e1",
            borderRadius: "6px",
          }}
        />
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Texto (no recalcula factorial)"
          style={{
            padding: "8px",
            width: "100%",
            border: "1px solid #cbd5e1",
            borderRadius: "6px",
          }}
        />
        <p style={{ marginTop: "10px" }}>Resultado factorial: {factorial}</p>
      </div>

      {/* COTIZACIÓN */}
      <div
        style={{
          background: "white",
          padding: "15px",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        }}
      >
        <h4 style={{ marginBottom: "10px" }}>🧾 Nota de Pedido</h4>

        <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
          <div style={{ flex: 1 }}>
            <label>Cantidad</label>
            <input
              type="number"
              value={cantidad}
              onChange={(e) => setCantidad(Number(e.target.value))}
              style={{
                padding: "8px",
                width: "100%",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label>Precio Unitario ($)</label>
            <input
              type="number"
              value={precio}
              onChange={(e) => setPrecio(Number(e.target.value))}
              style={{
                padding: "8px",
                width: "100%",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
              }}
            />
          </div>
        </div>

        <div>
          <label>Observaciones</label>
          <textarea
            value={observaciones}
            onChange={(e) => setObservaciones(e.target.value)}
            placeholder="Notas adicionales..."
            rows={3}
            style={{
              padding: "8px",
              width: "100%",
              border: "1px solid #cbd5e1",
              borderRadius: "6px",
              resize: "none",
            }}
          />
        </div>

        <div
          style={{
            marginTop: "15px",
            background: "#f1f5f9",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p>IVA (21%): ${iva.toFixed(2)}</p>
          <h4 style={{ color: "#2563eb" }}>Total: ${total.toFixed(2)}</h4>
        </div>
      </div>
    </div>
  );
};

export default FormUseMemo;