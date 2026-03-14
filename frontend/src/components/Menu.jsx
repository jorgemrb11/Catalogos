function Menu({ seccion, setSeccion }) {
  const botones = [
    { key: "tipos", label: "Tipos de incidencias" },
    { key: "centros", label: "Centros de costo" },
    { key: "perfiles", label: "Perfiles de usuario" },
    { key: "historias", label: "Historias de nómina" },
    { key: "documentos", label: "Documentación de ingreso" }
  ];

  return (
    <div className="menu-container">
      {botones.map((btn) => (
        <button
          key={btn.key}
          className={`menu-button ${seccion === btn.key ? "active" : ""}`}
          onClick={() => setSeccion(btn.key)}
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
}

export default Menu;