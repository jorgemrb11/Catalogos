import { Router } from "express";
import {
  obtenerTiposIncidencia,
  crearTipoIncidencia,
  actualizarTipoIncidencia,
  eliminarTipoIncidencia
} from "../controllers/tipoIncidencia.controller.js";

const router = Router();

router.get("/", obtenerTiposIncidencia);
router.post("/", crearTipoIncidencia);
router.put("/:id", actualizarTipoIncidencia);
router.delete("/:id", eliminarTipoIncidencia);

export default router;