let tiposIncidencia = [
  { id: 1, codigo: "RET", nombre: "Retraso" },
  { id: 2, codigo: "FAL", nombre: "Falta injustificada" },
  { id: 3, codigo: "ERR", nombre: "Error de datos" }
];

export function obtenerTiposIncidencia(req, res) {
  res.json(tiposIncidencia);
}

export function crearTipoIncidencia(req, res) {
  const nuevo = {
    id: tiposIncidencia.length
      ? Math.max(...tiposIncidencia.map((i) => i.id)) + 1
      : 1,
    ...req.body
  };

  tiposIncidencia.push(nuevo);
  res.json(nuevo);
}

export function actualizarTipoIncidencia(req, res) {
  const { id } = req.params;

  tiposIncidencia = tiposIncidencia.map((item) =>
    item.id == id ? { ...item, ...req.body } : item
  );

  res.json({ mensaje: "Actualizado correctamente" });
}

export function eliminarTipoIncidencia(req, res) {
  const { id } = req.params;

  tiposIncidencia = tiposIncidencia.filter((item) => item.id != id);

  res.json({ mensaje: "Eliminado correctamente" });
}