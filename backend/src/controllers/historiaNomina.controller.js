let historiasNomina = [
  { id: 1, periodo: "2025-01", estado: "Procesada" },
  { id: 2, periodo: "2025-02", estado: "Pendiente" },
  { id: 3, periodo: "2025-03", estado: "Procesada" }
];

export function obtenerHistoriasNomina(req, res) {
  res.json(historiasNomina);
}

export function crearHistoriaNomina(req, res) {
  const nuevo = {
    id: historiasNomina.length
      ? Math.max(...historiasNomina.map((i) => i.id)) + 1
      : 1,
    ...req.body
  };

  historiasNomina.push(nuevo);
  res.json(nuevo);
}

export function actualizarHistoriaNomina(req, res) {
  const { id } = req.params;

  historiasNomina = historiasNomina.map((item) =>
    item.id == id ? { ...item, ...req.body } : item
  );

  res.json({ mensaje: "Historia actualizada" });
}

export function eliminarHistoriaNomina(req, res) {
  const { id } = req.params;

  historiasNomina = historiasNomina.filter((item) => item.id != id);

  res.json({ mensaje: "Historia eliminada" });
}