import {
  obtenerTiposIncidencia,
  crearTipoIncidencia,
  actualizarTipoIncidencia,
  eliminarTipoIncidencia
} from "../api/tipoIncidencia.api";

import {
  obtenerCentrosCosto,
  crearCentroCosto,
  actualizarCentroCosto,
  eliminarCentroCosto
} from "../api/centroCosto.api";

import {
  obtenerPerfilesUsuario,
  crearPerfilUsuario,
  actualizarPerfilUsuario,
  eliminarPerfilUsuario
} from "../api/perfilUsuario.api";

import {
  obtenerHistoriasNomina,
  crearHistoriaNomina,
  actualizarHistoriaNomina,
  eliminarHistoriaNomina
} from "../api/historiaNomina.api";

import {
  obtenerDocumentosIngreso,
  crearDocumentoIngreso,
  actualizarDocumentoIngreso,
  eliminarDocumentoIngreso
} from "../api/documentoIngreso.api";

export const catalogos = {

  tipos: {
    titulo: "Tipos de Incidencias Operativas",
    obtenerDatos: obtenerTiposIncidencia,
    crearDato: crearTipoIncidencia,
    actualizarDato: actualizarTipoIncidencia,
    eliminarDato: eliminarTipoIncidencia,
    columnas: [
      { key: "codigo", label: "Código" },
      { key: "nombre", label: "Nombre" }
    ],
    camposFormulario: [
      { name: "codigo", label: "Código", type: "text" },
      { name: "nombre", label: "Nombre", type: "text" }
    ]
  },

  centros: {
    titulo: "Centros de Costo",
    obtenerDatos: obtenerCentrosCosto,
    crearDato: crearCentroCosto,
    actualizarDato: actualizarCentroCosto,
    eliminarDato: eliminarCentroCosto,
    columnas: [
      { key: "codigo", label: "Código" },
      { key: "nombre", label: "Nombre" }
    ],
    camposFormulario: [
      { name: "codigo", label: "Código", type: "text" },
      { name: "nombre", label: "Nombre", type: "text" }
    ]
  },

  perfiles: {
    titulo: "Perfiles de Usuario",
    obtenerDatos: obtenerPerfilesUsuario,
    crearDato: crearPerfilUsuario,
    actualizarDato: actualizarPerfilUsuario,
    eliminarDato: eliminarPerfilUsuario,
    columnas: [
      { key: "codigo", label: "Código" },
      { key: "nombre", label: "Nombre" }
    ],
    camposFormulario: [
      { name: "codigo", label: "Código", type: "text" },
      { name: "nombre", label: "Nombre", type: "text" }
    ]
  },

  historias: {
    titulo: "Historias de Nómina",
    obtenerDatos: obtenerHistoriasNomina,
    crearDato: crearHistoriaNomina,
    actualizarDato: actualizarHistoriaNomina,
    eliminarDato: eliminarHistoriaNomina,
    columnas: [
      { key: "periodo", label: "Período" },
      { key: "estado", label: "Estado" }
    ],
    camposFormulario: [
      { name: "periodo", label: "Período", type: "text" },
      { name: "estado", label: "Estado", type: "text" }
    ]
  },

  documentos: {
    titulo: "Documentación de Ingreso",
    obtenerDatos: obtenerDocumentosIngreso,
    crearDato: crearDocumentoIngreso,
    actualizarDato: actualizarDocumentoIngreso,
    eliminarDato: eliminarDocumentoIngreso,
    columnas: [
      { key: "nombre", label: "Documento" },
      { key: "obligatorio", label: "Obligatorio" }
    ],
    camposFormulario: [
      { name: "nombre", label: "Documento", type: "text" },
      { name: "obligatorio", label: "Obligatorio", type: "select", options: ["Sí", "No"] }
    ]
  }

};