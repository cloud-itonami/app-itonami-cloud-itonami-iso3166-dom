import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registrarProveedorRpe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    categoriaRpe: {
      displayName: 'CategoriaRpe';
      multiplicity: false;
      nullable: true;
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
    esMipyme: {
      displayName: 'EsMipyme';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proveedorId: {
      displayName: 'ProveedorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    razonSocial: {
      displayName: 'RazonSocial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registroMercantilNumber: {
      displayName: 'RegistroMercantilNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rncNumber: {
      displayName: 'RncNumber';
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
   * Register a new supplier in the Registro de Proveedores del Estado, validating RNC and Registro Mercantil prerequisites under Ley 47-25 Art. 172.
   */
  export interface Params {
    readonly categoriaRpe?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly esMipyme?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly estadoRegistro?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proveedorId: ActionParam.PrimitiveType<'string'>;

    readonly razonSocial: ActionParam.PrimitiveType<'string'>;

    readonly registroMercantilNumber: ActionParam.PrimitiveType<'string'>;

    readonly rncNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new supplier in the Registro de Proveedores del Estado, validating RNC and Registro Mercantil prerequisites under Ley 47-25 Art. 172.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registrarProveedorRpe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registrarProveedorRpe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new supplier in the Registro de Proveedores del Estado, validating RNC and Registro Mercantil prerequisites under Ley 47-25 Art. 172.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [categoriaRpe]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [esMipyme]
 * @param {ActionParam.PrimitiveType<"string">} [estadoRegistro]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proveedorId
 * @param {ActionParam.PrimitiveType<"string">} razonSocial
 * @param {ActionParam.PrimitiveType<"string">} registroMercantilNumber
 * @param {ActionParam.PrimitiveType<"string">} rncNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registrarProveedorRpe extends ActionDefinition<registrarProveedorRpe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registrarProveedorRpe';
    description: 'Register a new supplier in the Registro de Proveedores del Estado, validating RNC and Registro Mercantil prerequisites under Ley 47-25 Art. 172.';
    displayName: 'Registrar Proveedor en RPE';
    modifiedEntities: {
      ProveedoresDelEstado: {
        created: true;
        modified: false;
      };
    };
    parameters: registrarProveedorRpe.ParamsDefinition;
    rid: 'ri.action.registrar-proveedor-rpe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'registrar-proveedor-rpe';

    signatures: registrarProveedorRpe.Signatures;
  };
  apiName: 'registrarProveedorRpe';
  type: 'action';
  unsanitizedApiName: 'registrar-proveedor-rpe';
  osdkMetadata: typeof $osdkMetadata;
}

export const registrarProveedorRpe: registrarProveedorRpe = {
  apiName: 'registrarProveedorRpe',
  type: 'action',
  unsanitizedApiName: 'registrar-proveedor-rpe',
  osdkMetadata: $osdkMetadata,
};
