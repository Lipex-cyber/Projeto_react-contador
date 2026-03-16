import { useState } from "react";

function App() {

  const [contador, setContador] = useState(0);

  const aumentar = () => setContador(contador + 1);
  const diminuir = () => setContador(contador - 1);
  const resetar = () => setContador(0);

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #4facfe, #00f2fe)",
      fontFamily: "Arial"
    }}>

      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "15px",
        textAlign: "center",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
      }}>

        <h1 style={{marginBottom:"10px"}}>🚀 Projeto React</h1>

        <h2 style={{
          fontSize:"50px",
          color:"#333",
          transition:"0.3s"
        }}>
          {contador}
        </h2>

        <div style={{marginTop:"20px"}}>

          <button onClick={aumentar} style={botaoVerde}>
            + Aumentar
          </button>

          <button onClick={diminuir} style={botaoVermelho}>
            - Diminuir
          </button>

          <button onClick={resetar} style={botaoCinza}>
            Reset
          </button>

        </div>

        <p style={{marginTop:"20px", color:"#555"}}>
          Aplicação React desenvolvida por Felipe Borges
        </p>

      </div>
    </div>
  );
}

const botaoVerde = {
  padding:"10px 20px",
  margin:"10px",
  border:"none",
  borderRadius:"8px",
  fontSize:"16px",
  background:"#28a745",
  color:"white",
  cursor:"pointer"
};

const botaoVermelho = {
  padding:"10px 20px",
  margin:"10px",
  border:"none",
  borderRadius:"8px",
  fontSize:"16px",
  background:"#dc3545",
  color:"white",
  cursor:"pointer"
};

const botaoCinza = {
  padding:"10px 20px",
  margin:"10px",
  border:"none",
  borderRadius:"8px",
  fontSize:"16px",
  background:"#6c757d",
  color:"white",
  cursor:"pointer"
};

export default App;