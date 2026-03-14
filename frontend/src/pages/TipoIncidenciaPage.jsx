import { useEffect, useState } from "react";
import { obtenerTiposIncidencia } from "../api/tipoIncidencia.api";

function TipoIncidenciaPage() {
  const [datos, setDatos] = useState([]);
  const [error, setError] = useState("");

  const [nuevoCodigo, setNuevoCodigo] = useState("");
  const [nuevoNombre, setNuevoNombre] = useState("");

  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    obtenerTiposIncidencia()
      .then(setDatos)
      .catch((err) => setError(err.message));
  }, []);

  function agregarOActualizarRegistro() {
    if (!nuevoCodigo.trim() || !nuevoNombre.trim()) {
      alert("Debes ingresar código y nombre");
      return;
    }

    if (editandoId !== null) {
      const actualizados = datos.map((item) =>
        item.id === editandoId
          ? { ...item, codigo: nuevoCodigo, nombre: nuevoNombre }
          : item
      );

      setDatos(actualizados);
      setEditandoId(null);
    } else {
      const nuevo = {
        id: datos.length ? Math.max(...datos.map((item) => item.id)) + 1 : 1,
        codigo: nuevoCodigo,
        nombre: nuevoNombre
      };

      setDatos([...datos, nuevo]);
    }

    setNuevoCodigo("");
    setNuevoNombre("");
  }

  function editarRegistro(item) {
    setNuevoCodigo(item.codigo);
    setNuevoNombre(item.nombre);
    setEditandoId(item.id);
  }

  function eliminarRegistro(id) {
    const confirmar = window.confirm("¿Deseas eliminar este registro?");
    if (!confirmar) return;

    const filtrados = datos.filter((item) => item.id !== id);
    setDatos(filtrados);

    if (editandoId === id) {
      setEditandoId(null);
      setNuevoCodigo("");
      setNuevoNombre("");
    }
  }

  function cancelarEdicion() {
    setEditandoId(null);
    setNuevoCodigo("");
    setNuevoNombre("");
  }

  return (
    <div>
      <h2>Tipos de Incidencias Operativas</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div
        style={{
          marginBottom: "20px",
          padding: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px"
        }}
      >
        <h3>
          {editandoId !== null
            ? "Editar tipo de incidencia"
            : "Agregar nuevo tipo de incidencia"}
        </h3>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Código"
            value={nuevoCodigo}
            onChange={(e) => setNuevoCodigo(e.target.value)}
            style={{ padding: "8px", marginRight: "10px", width: "200px" }}
          />

          <input
            type="text"
            placeholder="Nombre"
            value={nuevoNombre}
            onChange={(e) => setNuevoNombre(e.target.value)}
            style={{ padding: "8px", marginRight: "10px", width: "300px" }}
          />

          <button
            onClick={agregarOActualizarRegistro}
            style={{ padding: "8px 14px", cursor: "pointer", marginRight: "10px" }}
          >
            {editandoId !== null ? "Actualizar" : "Agregar"}
          </button>

          {editandoId !== null && (
            <button
              onClick={cancelarEdicion}
              style={{ padding: "8px 14px", cursor: "pointer" }}
            >
              Cancelar
            </button>
          )}
        </div>
      </div>

      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Código</th>
            <th>Nombre</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.codigo}</td>
              <td>{item.nombre}</td>
              <td>
                <button
                  onClick={() => editarRegistro(item)}
                  style={{ padding: "6px 12px", cursor: "pointer", marginRight: "8px" }}
                >
                  Editar
                </button>

                <button
                  onClick={() => eliminarRegistro(item.id)}
                  style={{ padding: "6px 12px", cursor: "pointer" }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TipoIncidenciaPage;