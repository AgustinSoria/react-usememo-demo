import FormUseMemo from "./components/FormUseMemo"
import FormUseRef from "./components/FormUseRef"
import WithoutUseMemo from "./components/WithoutUseMemo";
import WithUseMemo from "./components/WithUseMemo";


function App() {


  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>useRef Demo (no re renderiza al escribir)</h2>
      <FormUseRef />
     
      <FormUseMemo />

      <h2> Comparacion del mismo component sin y con useMemo</h2>
      {/* <Comparacion del mismo component sin y con useMemo /> */}
            <h3>sin useMemo renderiza al escribir y re calcula</h3>

      <WithoutUseMemo />
            <h3>con useMemo re renderiza al escribir y solo re calcula si es necesario</h3>

      <WithUseMemo />
    </div>
  )
}

export default App
