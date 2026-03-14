const URL = "http://localhost:3001/api/documentos-ingreso";

export async function obtenerDocumentosIngreso() {
  const res = await fetch(URL);

  if (!res.ok) {
    throw new Error("Error al obtener documentos");
  }

  return await res.json();
}

export async function crearDocumentoIngreso(data) {
  const res = await fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return await res.json();
}

export async function actualizarDocumentoIngreso(id, data) {
  await fetch(`${URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
}

export async function eliminarDocumentoIngreso(id) {
  await fetch(`${URL}/${id}`, {
    method: "DELETE"
  });
}