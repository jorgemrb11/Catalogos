const URL = "http://localhost:3001/api/centros-costo";

export async function obtenerCentrosCosto() {
  const res = await fetch(URL);

  if (!res.ok) {
    throw new Error("Error al obtener centros de costo");
  }

  return await res.json();
}

export async function crearCentroCosto(data) {
  const res = await fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Error al crear centro de costo");
  }

  return await res.json();
}

export async function actualizarCentroCosto(id, data) {
  const res = await fetch(`${URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Error al actualizar centro de costo");
  }

  return await res.json();
}

export async function eliminarCentroCosto(id) {
  const res = await fetch(`${URL}/${id}`, {
    method: "DELETE"
  });

  if (!res.ok) {
    throw new Error("Error al eliminar centro de costo");
  }

  return await res.json();
}