import { useRef, useEffect } from "react";

const FormUseRef = () => {
  const inputRef = useRef(null);
  const submitCount = useRef(0);

  useEffect(() => {
    console.log("✅ Componente montado");
    inputRef.current.focus(); // Enfoca el input al cargar
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    submitCount.current += 1;
    console.log("🔹 Valor actual del input:", inputRef.current.value);
    console.log("🔹 Cantidad de submits (sin re-render):", submitCount.current);
    inputRef.current.value = ""; // Limpia el input manualmente
  };

  console.log("🎨 Renderizando componente (pero submitCount no lo causa)");

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Escribí algo..."
        style={{ padding: "6px" }}
      />
      <button type="submit">Enviar</button>
    </form>
  );
};

export default FormUseRef;
