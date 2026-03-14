import { Router } from "express";

import {
  obtenerDocumentosIngreso,
  crearDocumentoIngreso,
  actualizarDocumentoIngreso,
  eliminarDocumentoIngreso
} from "../controllers/documentoIngreso.controller.js";

const router = Router();

router.get("/", obtenerDocumentosIngreso);
router.post("/", crearDocumentoIngreso);
router.put("/:id", actualizarDocumentoIngreso);
router.delete("/:id", eliminarDocumentoIngreso);

export default router;