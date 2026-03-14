const URL = "http://localhost:3001/api/perfiles-usuario";

export async function obtenerPerfilesUsuario() {
  const res = await fetch(URL);

  if (!res.ok) {
    throw new Error("Error al obtener perfiles de usuario");
  }

  return await res.json();
}

export async function crearPerfilUsuario(data) {
  const res = await fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Error al crear perfil de usuario");
  }

  return await res.json();
}

export async function actualizarPerfilUsuario(id, data) {
  const res = await fetch(`${URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Error al actualizar perfil de usuario");
  }

  return await res.json();
}

export async function eliminarPerfilUsuario(id) {
  const res = await fetch(`${URL}/${id}`, {
    method: "DELETE"
  });

  if (!res.ok) {
    throw new Error("Error al eliminar perfil de usuario");
  }

  return await res.json();
}