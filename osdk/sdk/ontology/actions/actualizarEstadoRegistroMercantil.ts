import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace actualizarEstadoRegistroMercantil {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    camaraComercio: {
      displayName: 'CamaraComercio';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capitalSocial: {
      displayName: 'CapitalSocial';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    estadoRegistro: {
      displayName: 'EstadoRegistro';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fechaConstitucion: {
      displayName: 'FechaConstitucion';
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
    nombreComercial: {
      displayName: 'NombreComercial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proveedorId: {
      displayName: 'ProveedorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registroMercantilId: {
      displayName: 'RegistroMercantilId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tipoEntidad: {
      displayName: 'TipoEntidad';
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
   * Update the commercial registration status (activo, disuelto, cancelado) from Cámara de Comercio y Producción records.
   */
  export interface Params {
    readonly camaraComercio?: ActionParam.PrimitiveType<'string'> | null;

    readonly capitalSocial: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estadoRegistro?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fechaConstitucion?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nombreComercial: ActionParam.PrimitiveType<'string'>;

    readonly proveedorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registroMercantilId: ActionParam.PrimitiveType<'string'>;

    readonly tipoEntidad: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the commercial registration status (activo, disuelto, cancelado) from Cámara de Comercio y Producción records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: actualizarEstadoRegistroMercantil.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<actualizarEstadoRegistroMercantil.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the commercial registration status (activo, disuelto, cancelado) from Cámara de Comercio y Producción records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [camaraComercio]
 * @param {ActionParam.PrimitiveType<"double">} capitalSocial
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [estadoRegistro]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [fechaConstitucion]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} nombreComercial
 * @param {ActionParam.PrimitiveType<"string">} [proveedorId]
 * @param {ActionParam.PrimitiveType<"string">} registroMercantilId
 * @param {ActionParam.PrimitiveType<"string">} tipoEntidad
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface actualizarEstadoRegistroMercantil extends ActionDefinition<actualizarEstadoRegistroMercantil.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'actualizarEstadoRegistroMercantil';
    description: 'Update the commercial registration status (activo, disuelto, cancelado) from Cámara de Comercio y Producción records.';
    displayName: 'Actualizar Estado Registro Mercantil';
    modifiedEntities: {
      RegistroMercantil: {
        created: true;
        modified: false;
      };
    };
    parameters: actualizarEstadoRegistroMercantil.ParamsDefinition;
    rid: 'ri.action.actualizar-estado-registro-mercantil';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'actualizar-estado-registro-mercantil';

    signatures: actualizarEstadoRegistroMercantil.Signatures;
  };
  apiName: 'actualizarEstadoRegistroMercantil';
  type: 'action';
  unsanitizedApiName: 'actualizar-estado-registro-mercantil';
  osdkMetadata: typeof $osdkMetadata;
}

export const actualizarEstadoRegistroMercantil: actualizarEstadoRegistroMercantil = {
  apiName: 'actualizarEstadoRegistroMercantil',
  type: 'action',
  unsanitizedApiName: 'actualizar-estado-registro-mercantil',
  osdkMetadata: $osdkMetadata,
};
