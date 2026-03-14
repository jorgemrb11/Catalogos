import { Router } from "express";

import {
  obtenerHistoriasNomina,
  crearHistoriaNomina,
  actualizarHistoriaNomina,
  eliminarHistoriaNomina
} from "../controllers/historiaNomina.controller.js";

const router = Router();

router.get("/", obtenerHistoriasNomina);
router.post("/", crearHistoriaNomina);
router.put("/:id", actualizarHistoriaNomina);
router.delete("/:id", eliminarHistoriaNomina);

export default router;