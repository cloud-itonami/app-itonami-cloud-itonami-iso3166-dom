import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-dom under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProveedoresDelEstado = defineObject({
  apiName: "ProveedoresDelEstado",
  displayName: "Registro de Proveedores del Estado (RPE)",
  pluralDisplayName: "Registro de Proveedores del Estado (RPE)s",
  description: "A supplier entity registered in the RPE (Registro de Proveedores del Estado) maintained by DGCP under Ley 47-25 Art. 172. Tracks registration status, category, and eligibility for",
  primaryKeyPropertyApiName: "proveedorId",
  titlePropertyApiName: "proveedorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proveedorId: str(),
    razonSocial: str(),
    rncNumber: str(),
    registroMercantilNumber: str(),
    esMipyme: bool(),
    categoriaRpe: str(),
    estadoRegistro: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContratacionPublica = defineObject({
  apiName: "ContratacionPublica",
  displayName: "Contratación Pública",
  pluralDisplayName: "Contratación Públicas",
  description: "A public-sector procurement process governed by Ley 47-25 de Contrataciones Públicas (28 July 2025) and its Reglamento Decreto 52-26. Tracks procurement type, phase, and awarded su",
  primaryKeyPropertyApiName: "contratacionId",
  titlePropertyApiName: "contratacionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contratacionId: str(),
    tipoContratacion: str(),
    faseActual: str(),
    entidadContratante: str(),
    presupuestoReferencial: dbl(),
    esReservadoMipyme: bool(),
    fechaApertura: ts(),
    proveedorId: str(),
    gobernadorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistroMercantil = defineObject({
  apiName: "RegistroMercantil",
  displayName: "Registro Mercantil",
  pluralDisplayName: "Registro Mercantils",
  description: "A commercial registration record from Cámara de Comercio y Producción, required for supplier eligibility under Ley 47-25. Tracks entity type, capital, and registration status.",
  primaryKeyPropertyApiName: "registroMercantilId",
  titlePropertyApiName: "registroMercantilId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registroMercantilId: str(),
    nombreComercial: str(),
    tipoEntidad: str(),
    capitalSocial: dbl(),
    estadoRegistro: str(),
    fechaConstitucion: ts(),
    camaraComercio: str(),
    proveedorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNormativaLey4725 = defineObject({
  apiName: "NormativaLey4725",
  displayName: "Normativa Ley 47-25",
  pluralDisplayName: "Normativa Ley 47-25s",
  description: "A regulatory provision from Ley 47-25 de Contrataciones Públicas or its Reglamento Decreto 52-26. Used to validate procurement compliance rules.",
  primaryKeyPropertyApiName: "normativaId",
  titlePropertyApiName: "normativaId",
  implementsInterfaces: interfaceMapping,
  properties: {
    normativaId: str(),
    articulo: str(),
    titulo: str(),
    vigencia: bool(),
    fechaVigencia: ts(),
    fuenteNormativa: str(),
    contratacionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditoriaCumplimiento = defineObject({
  apiName: "AuditoriaCumplimiento",
  displayName: "Auditoría de Cumplimiento",
  pluralDisplayName: "Auditoría de Cumplimientos",
  description: "An audit record verifying a supplier's compliance with procurement requirements under Ley 47-25, including RPE, RNC, and Registro Mercantil checks.",
  primaryKeyPropertyApiName: "auditoriaId",
  titlePropertyApiName: "auditoriaId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditoriaId: str(),
    resultadoAuditoria: str(),
    verificacionRpe: bool(),
    verificacionRnc: bool(),
    verificacionRegistroMercantil: bool(),
    fechaAuditoria: ts(),
    observaciones: str(),
    proveedorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGobernadorMercadoEntrada = defineObject({
  apiName: "GobernadorMercadoEntrada",
  displayName: "Gobernador de Mercado-Entrada",
  pluralDisplayName: "Gobernador de Mercado-Entradas",
  description: "The governance actor responsible for orchestrating market-entry compliance workflows for the Dominican Republic, per the blueprint governor specification.",
  primaryKeyPropertyApiName: "gobernadorId",
  titlePropertyApiName: "gobernadorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gobernadorId: str(),
    iso3166: str(),
    estadoOperativo: bool(),
    versionLey: str(),
    fechaDespliegue: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProveedorParticipaEnContratacion = defineLink({
  apiName: "proveedorParticipaEnContratacion",
  one: {
    object: objProveedoresDelEstado,
    metadata: {
      apiName: "contrataciones",
      displayName: "contrataciones",
      pluralDisplayName: "contrataciones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContratacionPublica,
    metadata: {
      apiName: "proveedores",
      displayName: "proveedores",
      pluralDisplayName: "proveedores",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proveedorId",
});

export const linkProveedorTieneRegistroMercantil = defineLink({
  apiName: "proveedorTieneRegistroMercantil",
  one: {
    object: objProveedoresDelEstado,
    metadata: {
      apiName: "registrosMercantiles",
      displayName: "registrosMercantiles",
      pluralDisplayName: "registrosMercantiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistroMercantil,
    metadata: {
      apiName: "proveedor",
      displayName: "proveedor",
      pluralDisplayName: "proveedor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proveedorId",
});

export const linkContratacionSujetaAnormativa = defineLink({
  apiName: "contratacionSujetaAnormativa",
  one: {
    object: objContratacionPublica,
    metadata: {
      apiName: "normativasAplicables",
      displayName: "normativasAplicables",
      pluralDisplayName: "normativasAplicables",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNormativaLey4725,
    metadata: {
      apiName: "contrataciones",
      displayName: "contrataciones",
      pluralDisplayName: "contrataciones",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contratacionId",
});

export const linkProveedorAuditadoEn = defineLink({
  apiName: "proveedorAuditadoEn",
  one: {
    object: objProveedoresDelEstado,
    metadata: {
      apiName: "auditorias",
      displayName: "auditorias",
      pluralDisplayName: "auditorias",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditoriaCumplimiento,
    metadata: {
      apiName: "proveedor",
      displayName: "proveedor",
      pluralDisplayName: "proveedor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proveedorId",
});

export const linkGobernadorSupervisaContratacion = defineLink({
  apiName: "gobernadorSupervisaContratacion",
  one: {
    object: objGobernadorMercadoEntrada,
    metadata: {
      apiName: "contratacionesSupervisadas",
      displayName: "contratacionesSupervisadas",
      pluralDisplayName: "contratacionesSupervisadas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContratacionPublica,
    metadata: {
      apiName: "gobernador",
      displayName: "gobernador",
      pluralDisplayName: "gobernador",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gobernadorId",
});

export const actionRegistrarProveedorRpe = defineCreateObjectAction({
  objectType: objProveedoresDelEstado,
  apiName: "registrar-proveedor-rpe",
  displayName: "Registrar Proveedor en RPE",
  description: "Register a new supplier in the Registro de Proveedores del Estado, validating RNC and Registro Mercantil prerequisites under Ley 47-25 Art. 172.",
  status: "active",
  parameterConfiguration: {
    proveedorId: reqStr(),
    razonSocial: reqStr(),
    rncNumber: reqStr(),
    registroMercantilNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAbrirContratacionPublica = defineCreateObjectAction({
  objectType: objContratacionPublica,
  apiName: "abrir-contratacion-publica",
  displayName: "Abrir Contratación Pública",
  description: "Initiate a new public procurement process under DGCP authority, selecting procurement type and determining MIPYME reserved-contract eligibility.",
  status: "active",
  parameterConfiguration: {
    contratacionId: reqStr(),
    tipoContratacion: reqStr(),
    faseActual: reqStr(),
    entidadContratante: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEjecutarAuditoriaCumplimiento = defineCreateObjectAction({
  objectType: objAuditoriaCumplimiento,
  apiName: "ejecutar-auditoria-cumplimiento",
  displayName: "Ejecutar Auditoría de Cumplimiento",
  description: "Run a compliance audit on a supplier verifying RPE, RNC, and Registro Mercantil registrations against current Ley 47-25 requirements.",
  status: "active",
  parameterConfiguration: {
    auditoriaId: reqStr(),
    resultadoAuditoria: reqStr(),
    verificacionRpe: reqBool(),
    verificacionRnc: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActualizarEstadoRegistroMercantil = defineCreateObjectAction({
  objectType: objRegistroMercantil,
  apiName: "actualizar-estado-registro-mercantil",
  displayName: "Actualizar Estado Registro Mercantil",
  description: "Update the commercial registration status (activo, disuelto, cancelado) from Cámara de Comercio y Producción records.",
  status: "active",
  parameterConfiguration: {
    registroMercantilId: reqStr(),
    nombreComercial: reqStr(),
    tipoEntidad: reqStr(),
    capitalSocial: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDesplegarGobernadorMercadoEntrada = defineCreateObjectAction({
  objectType: objGobernadorMercadoEntrada,
  apiName: "desplegar-gobernador-mercado-entrada",
  displayName: "Desplegar Gobernador de Mercado-Entrada",
  description: "Deploy or redeploy the market-entry compliance governor actor for the Dominican Republic jurisdiction.",
  status: "active",
  parameterConfiguration: {
    gobernadorId: reqStr(),
    iso3166: reqStr(),
    estadoOperativo: reqBool(),
    versionLey: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
