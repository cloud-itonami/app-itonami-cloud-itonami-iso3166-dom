export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-dom" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dompublicprocurementcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Dom" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dominican Republic Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for DGCP/SECP public-procurement compliance under Ley 47-25 de Contrataciones Públicas, covering supplier registration (RPE), tax registration (RNC/DGII), commercial registration (Cá" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dom-public-procurement-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProveedoresDelEstado": "proveedorId",
  "ContratacionPublica": "contratacionId",
  "RegistroMercantil": "registroMercantilId",
  "NormativaLey4725": "normativaId",
  "AuditoriaCumplimiento": "auditoriaId",
  "GobernadorMercadoEntrada": "gobernadorId"
} as const;
export const ACTION_BINDINGS = {
  "registrar-proveedor-rpe": {
    "objectType": "ProveedoresDelEstado",
    "primaryKey": "proveedorId"
  },
  "abrir-contratacion-publica": {
    "objectType": "ContratacionPublica",
    "primaryKey": "contratacionId"
  },
  "ejecutar-auditoria-cumplimiento": {
    "objectType": "AuditoriaCumplimiento",
    "primaryKey": "auditoriaId"
  },
  "actualizar-estado-registro-mercantil": {
    "objectType": "RegistroMercantil",
    "primaryKey": "registroMercantilId"
  },
  "desplegar-gobernador-mercado-entrada": {
    "objectType": "GobernadorMercadoEntrada",
    "primaryKey": "gobernadorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
