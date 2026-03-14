const URL = "http://localhost:3001/api/tipo-incidencias";

export async function obtenerTiposIncidencia() {
  const res = await fetch(URL);

  if (!res.ok) {
    throw new Error("Error al obtener tipos de incidencia");
  }

  return await res.json();
}

export async function crearTipoIncidencia(data) {
  const res = await fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Error al crear tipo de incidencia");
  }

  return await res.json();
}

export async function actualizarTipoIncidencia(id, data) {
  const res = await fetch(`${URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Error al actualizar tipo de incidencia");
  }

  return await res.json();
}

export async function eliminarTipoIncidencia(id) {
  const res = await fetch(`${URL}/${id}`, {
    method: "DELETE"
  });

  if (!res.ok) {
    throw new Error("Error al eliminar tipo de incidencia");
  }

  return await res.json();
}