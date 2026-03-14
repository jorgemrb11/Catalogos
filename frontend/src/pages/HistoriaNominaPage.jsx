import { useEffect, useState } from "react";
import { obtenerHistoriasNomina } from "../api/historiaNomina.api";

function HistoriaNominaPage() {
  const [datos, setDatos] = useState([]);
  const [error, setError] = useState("");

  const [nuevoPeriodo, setNuevoPeriodo] = useState("");
  const [nuevoEstado, setNuevoEstado] = useState("");

  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    obtenerHistoriasNomina()
      .then(setDatos)
      .catch((err) => setError(err.message));
  }, []);

  function agregarOActualizarRegistro() {
    if (!nuevoPeriodo.trim() || !nuevoEstado.trim()) {
      alert("Debes ingresar período y estado");
      return;
    }

    if (editandoId !== null) {
      const actualizados = datos.map((item) =>
        item.id === editandoId
          ? { ...item, periodo: nuevoPeriodo, estado: nuevoEstado }
          : item
      );

      setDatos(actualizados);
      setEditandoId(null);
    } else {
      const nuevo = {
        id: datos.length ? Math.max(...datos.map((item) => item.id)) + 1 : 1,
        periodo: nuevoPeriodo,
        estado: nuevoEstado
      };

      setDatos([...datos, nuevo]);
    }

    setNuevoPeriodo("");
    setNuevoEstado("");
  }

  function editarRegistro(item) {
    setNuevoPeriodo(item.periodo);
    setNuevoEstado(item.estado);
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
    setNuevoPeriodo("");
    setNuevoEstado("");
  }

  return (
    <div>
      <h2>Historias de Nómina</h2>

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
            ? "Editar historia de nómina"
            : "Agregar nueva historia de nómina"}
        </h3>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Período"
            value={nuevoPeriodo}
            onChange={(e) => setNuevoPeriodo(e.target.value)}
            style={{ padding: "8px", marginRight: "10px", width: "200px" }}
          />

          <input
            type="text"
            placeholder="Estado"
            value={nuevoEstado}
            onChange={(e) => setNuevoEstado(e.target.value)}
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
            <th>Período</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {datos.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.periodo}</td>
              <td>{item.estado}</td>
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

export default HistoriaNominaPage;