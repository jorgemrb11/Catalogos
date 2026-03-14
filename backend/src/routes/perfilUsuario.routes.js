import { Router } from "express";
import {
  obtenerPerfilesUsuario,
  crearPerfilUsuario,
  actualizarPerfilUsuario,
  eliminarPerfilUsuario
} from "../controllers/perfilUsuario.controller.js";

const router = Router();

router.get("/", obtenerPerfilesUsuario);
router.post("/", crearPerfilUsuario);
router.put("/:id", actualizarPerfilUsuario);
router.delete("/:id", eliminarPerfilUsuario);

export default router;