import { useEffect, useState } from "react";
import { obtenerDocumentosIngreso } from "../api/documentoIngreso.api";

function DocumentoIngresoPage() {
  const [datos, setDatos] = useState([]);
  const [error, setError] = useState("");

  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoObligatorio, setNuevoObligatorio] = useState("");

  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    obtenerDocumentosIngreso()
      .then(setDatos)
      .catch((err) => setError(err.message));
  }, []);

  function agregarOActualizarRegistro() {
    if (!nuevoNombre.trim() || !nuevoObligatorio.trim()) {
      alert("Debes ingresar el documento y si es obligatorio");
      return;
    }

    if (editandoId !== null) {
      const actualizados = datos.map((item) =>
        item.id === editandoId
          ? { ...item, nombre: nuevoNombre, obligatorio: nuevoObligatorio }
          : item
      );

      setDatos(actualizados);
      setEditandoId(null);
    } else {
      const nuevo = {
        id: datos.length ? Math.max(...datos.map((item) => item.id)) + 1 : 1,
        nombre: nuevoNombre,
        obligatorio: nuevoObligatorio
      };

      setDatos([...datos, nuevo]);
    }

    setNuevoNombre("");
    setNuevoObligatorio("");
  }

  function editarRegistro(item) {
    setNuevoNombre(item.nombre);
    setNuevoObligatorio(item.obligatorio);
    setEditandoId(item.id);
  }

  function eliminarRegistro(id) {
    const confirmar = window.confirm("¿Deseas eliminar este registro?");
    if (!confirmar) return;

    const filtrados = datos.filter((item) => item.id !== id);
    setDatos(filtrados);

    if (editandoId === id) {
      cancelarEdicion();
    }
  }

  function cancelarEdicion() {
    setEditandoId(null);
    setNuevoNombre("");
    setNuevoObligatorio("");
  }

  return (
    <div>
      <h2>Documentación de Ingreso</h2>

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
            ? "Editar documento"
            : "Agregar nuevo documento"}
        </h3>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Nombre del documento"
            value={nuevoNombre}
            onChange={(e) => setNuevoNombre(e.target.value)}
            style={{ padding: "8px", marginRight: "10px", width: "300px" }}
          />

          <select
            value={nuevoObligatorio}
            onChange={(e) => setNuevoObligatorio(e.target.value)}
            style={{ padding: "8px", marginRight: "10px" }}
          >
            <option value="">Seleccione</option>
            <option value="Sí">Sí</option>
            <option value="No">No</option>
          </select>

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
            <th>Documento</th>
            <th>Obligatorio</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {datos.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.nombre}</td>
              <td>{item.obligatorio}</td>
              <td>
                <button
                  onClick={() => editarRegistro(item)}
                  style={{ padding: "6px 12px", marginRight: "8px", cursor: "pointer" }}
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

export default DocumentoIngresoPage;