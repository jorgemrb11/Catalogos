const URL = "http://localhost:3001/api/historias-nomina";

export async function obtenerHistoriasNomina() {
  const res = await fetch(URL);

  if (!res.ok) {
    throw new Error("Error al obtener historias de nómina");
  }

  return await res.json();
}

export async function crearHistoriaNomina(data) {
  const res = await fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return await res.json();
}

export async function actualizarHistoriaNomina(id, data) {
  await fetch(`${URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
}

export async function eliminarHistoriaNomina(id) {
  await fetch(`${URL}/${id}`, {
    method: "DELETE"
  });
}