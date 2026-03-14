let documentosIngreso = [
  { id: 1, nombre: "DPI", obligatorio: "Sí" },
  { id: 2, nombre: "Contrato firmado", obligatorio: "Sí" },
  { id: 3, nombre: "Carta de antecedentes", obligatorio: "No" }
];

export function obtenerDocumentosIngreso(req, res) {
  res.json(documentosIngreso);
}

export function crearDocumentoIngreso(req, res) {
  const nuevo = {
    id: documentosIngreso.length
      ? Math.max(...documentosIngreso.map((i) => i.id)) + 1
      : 1,
    ...req.body
  };

  documentosIngreso.push(nuevo);
  res.json(nuevo);
}

export function actualizarDocumentoIngreso(req, res) {
  const { id } = req.params;

  documentosIngreso = documentosIngreso.map((item) =>
    item.id == id ? { ...item, ...req.body } : item
  );

  res.json({ mensaje: "Documento actualizado" });
}

export function eliminarDocumentoIngreso(req, res) {
  const { id } = req.params;

  documentosIngreso = documentosIngreso.filter((item) => item.id != id);

  res.json({ mensaje: "Documento eliminado" });
}