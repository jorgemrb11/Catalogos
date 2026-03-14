import { useState } from "react";
import Menu from "./components/Menu";
import CatalogoPage from "./components/CatalogoPage";
import { catalogos } from "./config/catalogos";

function App() {
  const [seccion, setSeccion] = useState("tipos");

  return (
    <div className="app-container">
      <h1 className="app-title">Catálogos de Nómina</h1>

      <Menu seccion={seccion} setSeccion={setSeccion} />

      <div className="section-space">
        <CatalogoPage {...catalogos[seccion]} />
      </div>
    </div>
  );
}

export default App;