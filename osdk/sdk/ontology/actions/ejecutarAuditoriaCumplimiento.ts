import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ejecutarAuditoriaCumplimiento {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditoriaId: {
      displayName: 'AuditoriaId';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fechaAuditoria: {
      displayName: 'FechaAuditoria';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observaciones: {
      displayName: 'Observaciones';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proveedorId: {
      displayName: 'ProveedorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resultadoAuditoria: {
      displayName: 'ResultadoAuditoria';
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
    verificacionRegistroMercantil: {
      displayName: 'VerificacionRegistroMercantil';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    verificacionRnc: {
      displayName: 'VerificacionRnc';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    verificacionRpe: {
      displayName: 'VerificacionRpe';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Run a compliance audit on a supplier verifying RPE, RNC, and Registro Mercantil registrations against current Ley 47-25 requirements.
   */
  export interface Params {
    readonly auditoriaId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fechaAuditoria?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly observaciones?: ActionParam.PrimitiveType<'string'> | null;

    readonly proveedorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resultadoAuditoria: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificacionRegistroMercantil?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly verificacionRnc: ActionParam.PrimitiveType<'boolean'>;

    readonly verificacionRpe: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a compliance audit on a supplier verifying RPE, RNC, and Registro Mercantil registrations against current Ley 47-25 requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ejecutarAuditoriaCumplimiento.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ejecutarAuditoriaCumplimiento.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a compliance audit on a supplier verifying RPE, RNC, and Registro Mercantil registrations against current Ley 47-25 requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditoriaId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [fechaAuditoria]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [observaciones]
 * @param {ActionParam.PrimitiveType<"string">} [proveedorId]
 * @param {ActionParam.PrimitiveType<"string">} resultadoAuditoria
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verificacionRegistroMercantil]
 * @param {ActionParam.PrimitiveType<"boolean">} verificacionRnc
 * @param {ActionParam.PrimitiveType<"boolean">} verificacionRpe
 */
export interface ejecutarAuditoriaCumplimiento extends ActionDefinition<ejecutarAuditoriaCumplimiento.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ejecutarAuditoriaCumplimiento';
    description: 'Run a compliance audit on a supplier verifying RPE, RNC, and Registro Mercantil registrations against current Ley 47-25 requirements.';
    displayName: 'Ejecutar Auditoría de Cumplimiento';
    modifiedEntities: {
      AuditoriaCumplimiento: {
        created: true;
        modified: false;
      };
    };
    parameters: ejecutarAuditoriaCumplimiento.ParamsDefinition;
    rid: 'ri.action.ejecutar-auditoria-cumplimiento';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ejecutar-auditoria-cumplimiento';

    signatures: ejecutarAuditoriaCumplimiento.Signatures;
  };
  apiName: 'ejecutarAuditoriaCumplimiento';
  type: 'action';
  unsanitizedApiName: 'ejecutar-auditoria-cumplimiento';
  osdkMetadata: typeof $osdkMetadata;
}

export const ejecutarAuditoriaCumplimiento: ejecutarAuditoriaCumplimiento = {
  apiName: 'ejecutarAuditoriaCumplimiento',
  type: 'action',
  unsanitizedApiName: 'ejecutar-auditoria-cumplimiento',
  osdkMetadata: $osdkMetadata,
};
