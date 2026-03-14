let perfilesUsuario = [
  { id: 1, codigo: "ADMIN", nombre: "Administrador" },
  { id: 2, codigo: "RRHH", nombre: "Recursos Humanos" },
  { id: 3, codigo: "CONS", nombre: "Consulta" }
];

export function obtenerPerfilesUsuario(req, res) {
  res.json(perfilesUsuario);
}

export function crearPerfilUsuario(req, res) {
  const nuevo = {
    id: perfilesUsuario.length
      ? Math.max(...perfilesUsuario.map((i) => i.id)) + 1
      : 1,
    ...req.body
  };

  perfilesUsuario.push(nuevo);
  res.json(nuevo);
}

export function actualizarPerfilUsuario(req, res) {
  const { id } = req.params;

  perfilesUsuario = perfilesUsuario.map((item) =>
    item.id == id ? { ...item, ...req.body } : item
  );

  res.json({ mensaje: "Actualizado correctamente" });
}

export function eliminarPerfilUsuario(req, res) {
  const { id } = req.params;

  perfilesUsuario = perfilesUsuario.filter((item) => item.id != id);

  res.json({ mensaje: "Eliminado correctamente" });
}