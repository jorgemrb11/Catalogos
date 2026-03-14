import { useEffect, useState } from "react";

function CatalogoPage({
  titulo,
  columnas,
  obtenerDatos,
  camposFormulario,
  crearDato,
  actualizarDato,
  eliminarDato
}) {
  const [datos, setDatos] = useState([]);
  const [error, setError] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const [formulario, setFormulario] = useState({});

  async function cargarDatos() {
    try {
      const respuesta = await obtenerDatos();
      setDatos(respuesta);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    cargarDatos();
  }, [obtenerDatos]);

  function cambiarCampo(nombre, valor) {
    setFormulario((prev) => ({
      ...prev,
      [nombre]: valor
    }));
  }

  function limpiarFormulario() {
    setFormulario({});
    setEditandoId(null);
  }

  async function agregarOActualizarRegistro() {
    for (const campo of camposFormulario) {
      if (!formulario[campo.name]?.toString().trim()) {
        alert(`Debes ingresar ${campo.label}`);
        return;
      }
    }

    try {
      if (editandoId !== null) {
        if (actualizarDato) {
          await actualizarDato(editandoId, formulario);
          await cargarDatos();
        } else {
          const actualizados = datos.map((item) =>
            item.id === editandoId ? { ...item, ...formulario } : item
          );
          setDatos(actualizados);
        }
      } else {
        if (crearDato) {
          await crearDato(formulario);
          await cargarDatos();
        } else {
          const nuevo = {
            id: datos.length ? Math.max(...datos.map((item) => item.id)) + 1 : 1,
            ...formulario
          };
          setDatos([...datos, nuevo]);
        }
      }

      limpiarFormulario();
    } catch (err) {
      setError(err.message);
    }
  }

  function editarRegistro(item) {
    setFormulario(item);
    setEditandoId(item.id);
  }

  async function eliminarRegistro(id) {
    const confirmar = window.confirm("¿Deseas eliminar este registro?");
    if (!confirmar) return;

    try {
      if (eliminarDato) {
        await eliminarDato(id);
        await cargarDatos();
      } else {
        setDatos(datos.filter((item) => item.id !== id));
      }

      if (editandoId === id) {
        limpiarFormulario();
      }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <div className="card">
        <h2>{titulo}</h2>

        {error && <p className="error-text">{error}</p>}

        <h3>{editandoId !== null ? "Editar registro" : "Agregar registro"}</h3>

        <div className="form-row">
          {camposFormulario.map((campo) =>
            campo.type === "select" ? (
              <select
                key={campo.name}
                className="select"
                value={formulario[campo.name] || ""}
                onChange={(e) => cambiarCampo(campo.name, e.target.value)}
              >
                <option value="">Seleccione</option>
                {campo.options.map((op) => (
                  <option key={op} value={op}>
                    {op}
                  </option>
                ))}
              </select>
            ) : (
              <input
                key={campo.name}
                type="text"
                className="input"
                placeholder={campo.label}
                value={formulario[campo.name] || ""}
                onChange={(e) => cambiarCampo(campo.name, e.target.value)}
              />
            )
          )}

          <button
            className="button button-primary"
            onClick={agregarOActualizarRegistro}
          >
            {editandoId !== null ? "Actualizar" : "Agregar"}
          </button>

          {editandoId !== null && (
            <button
              className="button button-secondary"
              onClick={limpiarFormulario}
            >
              Cancelar
            </button>
          )}
        </div>
      </div>

      <div className="card table-container">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              {columnas.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {datos.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>

                {columnas.map((col) => (
                  <td key={col.key}>{item[col.key]}</td>
                ))}

                <td>
                  <div className="actions">
                    <button
                      className="button button-warning"
                      onClick={() => editarRegistro(item)}
                    >
                      Editar
                    </button>

                    <button
                      className="button button-danger"
                      onClick={() => eliminarRegistro(item.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CatalogoPage;