let centrosCosto = [
  { id: 1, codigo: "ADM", nombre: "Administración" },
  { id: 2, codigo: "RH", nombre: "Recursos Humanos" },
  { id: 3, codigo: "FIN", nombre: "Finanzas" }
];

export function obtenerCentrosCosto(req, res) {
  res.json(centrosCosto);
}

export function crearCentroCosto(req, res) {
  const nuevo = {
    id: centrosCosto.length
      ? Math.max(...centrosCosto.map((i) => i.id)) + 1
      : 1,
    ...req.body
  };

  centrosCosto.push(nuevo);
  res.json(nuevo);
}

export function actualizarCentroCosto(req, res) {
  const { id } = req.params;

  centrosCosto = centrosCosto.map((item) =>
    item.id == id ? { ...item, ...req.body } : item
  );

  res.json({ mensaje: "Actualizado correctamente" });
}

export function eliminarCentroCosto(req, res) {
  const { id } = req.params;

  centrosCosto = centrosCosto.filter((item) => item.id != id);

  res.json({ mensaje: "Eliminado correctamente" });
}