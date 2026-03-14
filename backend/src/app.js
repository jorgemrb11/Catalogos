import express from "express";
import cors from "cors";

import tipoIncidenciaRoutes from "./routes/tipoIncidencia.routes.js";
import centroCostoRoutes from "./routes/centroCosto.routes.js";
import perfilUsuarioRoutes from "./routes/perfilUsuario.routes.js";
import historiaNominaRoutes from "./routes/historiaNomina.routes.js";
import documentoIngresoRoutes from "./routes/documentoIngreso.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend funcionando");
});

app.use("/api/tipo-incidencias", tipoIncidenciaRoutes);
app.use("/api/centros-costo", centroCostoRoutes);
app.use("/api/perfiles-usuario", perfilUsuarioRoutes);
app.use("/api/historias-nomina", historiaNominaRoutes);
app.use("/api/documentos-ingreso", documentoIngresoRoutes);

export default app;