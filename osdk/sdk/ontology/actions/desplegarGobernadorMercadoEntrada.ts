import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace desplegarGobernadorMercadoEntrada {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estadoOperativo: {
      displayName: 'EstadoOperativo';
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
    fechaDespliegue: {
      displayName: 'FechaDespliegue';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    gobernadorId: {
      displayName: 'GobernadorId';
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
    iso3166: {
      displayName: 'Iso3166';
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
    versionLey: {
      displayName: 'VersionLey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Deploy or redeploy the market-entry compliance governor actor for the Dominican Republic jurisdiction.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estadoOperativo: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fechaDespliegue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly gobernadorId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionLey: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploy or redeploy the market-entry compliance governor actor for the Dominican Republic jurisdiction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: desplegarGobernadorMercadoEntrada.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<desplegarGobernadorMercadoEntrada.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploy or redeploy the market-entry compliance governor actor for the Dominican Republic jurisdiction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} estadoOperativo
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [fechaDespliegue]
 * @param {ActionParam.PrimitiveType<"string">} gobernadorId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} versionLey
 */
export interface desplegarGobernadorMercadoEntrada extends ActionDefinition<desplegarGobernadorMercadoEntrada.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'desplegarGobernadorMercadoEntrada';
    description: 'Deploy or redeploy the market-entry compliance governor actor for the Dominican Republic jurisdiction.';
    displayName: 'Desplegar Gobernador de Mercado-Entrada';
    modifiedEntities: {
      GobernadorMercadoEntrada: {
        created: true;
        modified: false;
      };
    };
    parameters: desplegarGobernadorMercadoEntrada.ParamsDefinition;
    rid: 'ri.action.desplegar-gobernador-mercado-entrada';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'desplegar-gobernador-mercado-entrada';

    signatures: desplegarGobernadorMercadoEntrada.Signatures;
  };
  apiName: 'desplegarGobernadorMercadoEntrada';
  type: 'action';
  unsanitizedApiName: 'desplegar-gobernador-mercado-entrada';
  osdkMetadata: typeof $osdkMetadata;
}

export const desplegarGobernadorMercadoEntrada: desplegarGobernadorMercadoEntrada = {
  apiName: 'desplegarGobernadorMercadoEntrada',
  type: 'action',
  unsanitizedApiName: 'desplegar-gobernador-mercado-entrada',
  osdkMetadata: $osdkMetadata,
};
