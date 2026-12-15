import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace abrirContratacionPublica {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contratacionId: {
      displayName: 'ContratacionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entidadContratante: {
      displayName: 'EntidadContratante';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    esReservadoMipyme: {
      displayName: 'EsReservadoMipyme';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    faseActual: {
      displayName: 'FaseActual';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fechaApertura: {
      displayName: 'FechaApertura';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    gobernadorId: {
      displayName: 'GobernadorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    presupuestoReferencial: {
      displayName: 'PresupuestoReferencial';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    proveedorId: {
      displayName: 'ProveedorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tipoContratacion: {
      displayName: 'TipoContratacion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiate a new public procurement process under DGCP authority, selecting procurement type and determining MIPYME reserved-contract eligibility.
   */
  export interface Params {
    readonly contratacionId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entidadContratante: ActionParam.PrimitiveType<'string'>;

    readonly esReservadoMipyme?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly faseActual: ActionParam.PrimitiveType<'string'>;

    readonly fechaApertura?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly gobernadorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly presupuestoReferencial?: ActionParam.PrimitiveType<'double'> | null;

    readonly proveedorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tipoContratacion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a new public procurement process under DGCP authority, selecting procurement type and determining MIPYME reserved-contract eligibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: abrirContratacionPublica.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<abrirContratacionPublica.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a new public procurement process under DGCP authority, selecting procurement type and determining MIPYME reserved-contract eligibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contratacionId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entidadContratante
 * @param {ActionParam.PrimitiveType<"boolean">} [esReservadoMipyme]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} faseActual
 * @param {ActionParam.PrimitiveType<"timestamp">} [fechaApertura]
 * @param {ActionParam.PrimitiveType<"string">} [gobernadorId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [presupuestoReferencial]
 * @param {ActionParam.PrimitiveType<"string">} [proveedorId]
 * @param {ActionParam.PrimitiveType<"string">} tipoContratacion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface abrirContratacionPublica extends ActionDefinition<abrirContratacionPublica.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'abrirContratacionPublica';
    description: 'Initiate a new public procurement process under DGCP authority, selecting procurement type and determining MIPYME reserved-contract eligibility.';
    displayName: 'Abrir Contratación Pública';
    modifiedEntities: {
      ContratacionPublica: {
        created: true;
        modified: false;
      };
    };
    parameters: abrirContratacionPublica.ParamsDefinition;
    rid: 'ri.action.abrir-contratacion-publica';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'abrir-contratacion-publica';

    signatures: abrirContratacionPublica.Signatures;
  };
  apiName: 'abrirContratacionPublica';
  type: 'action';
  unsanitizedApiName: 'abrir-contratacion-publica';
  osdkMetadata: typeof $osdkMetadata;
}

export const abrirContratacionPublica: abrirContratacionPublica = {
  apiName: 'abrirContratacionPublica',
  type: 'action',
  unsanitizedApiName: 'abrir-contratacion-publica',
  osdkMetadata: $osdkMetadata,
};
