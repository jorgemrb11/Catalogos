import { Router } from "express";
import {
  obtenerCentrosCosto,
  crearCentroCosto,
  actualizarCentroCosto,
  eliminarCentroCosto
} from "../controllers/centroCosto.controller.js";

const router = Router();

router.get("/", obtenerCentrosCosto);
router.post("/", crearCentroCosto);
router.put("/:id", actualizarCentroCosto);
router.delete("/:id", eliminarCentroCosto);

export default router;