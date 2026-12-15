import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ContratacionPublica } from './ContratacionPublica.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GobernadorMercadoEntrada {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'estadoOperativo'
    | 'executionMode'
    | 'fechaDespliegue'
    | 'gobernadorId'
    | 'governanceStatus'
    | 'iso3166'
    | 'updatedAt'
    | 'validationDigest'
    | 'versionLey';

  export interface Links {
    readonly contratacionesSupervisadas: ContratacionPublica.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstadoOperativo'
     */
    readonly estadoOperativo: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FechaDespliegue'
     */
    readonly fechaDespliegue: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GobernadorId'
     */
    readonly gobernadorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166'
     */
    readonly iso3166: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VersionLey'
     */
    readonly versionLey: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GobernadorMercadoEntrada, GobernadorMercadoEntrada.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GobernadorMercadoEntrada.Props = keyof GobernadorMercadoEntrada.Props,
  > = $Osdk.Instance<GobernadorMercadoEntrada, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GobernadorMercadoEntrada.Props = keyof GobernadorMercadoEntrada.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GobernadorMercadoEntrada extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GobernadorMercadoEntrada';
  primaryKeyApiName: 'gobernadorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GobernadorMercadoEntrada.ObjectSet;
    props: GobernadorMercadoEntrada.Props;
    linksType: GobernadorMercadoEntrada.Links;
    strictProps: GobernadorMercadoEntrada.StrictProps;
    requiredProps: 'gobernadorId';
    apiName: 'GobernadorMercadoEntrada';
    description: 'The governance actor responsible for orchestrating market-entry compliance workflows for the Dominican Republic, per the blueprint governor specification.';
    displayName: 'Gobernador de Mercado-Entrada';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      contratacionesSupervisadas: $ObjectMetadata.Link<ContratacionPublica, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'gobernadorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstadoOperativo'
       */
      estadoOperativo: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FechaDespliegue'
       */
      fechaDespliegue: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GobernadorId'
       */
      gobernadorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166'
       */
      iso3166: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VersionLey'
       */
      versionLey: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GobernadorMercadoEntrada';
    status: 'ACTIVE';
    titleProperty: 'gobernadorId';
    type: 'object';
    visibility: undefined;
  };
}

export const GobernadorMercadoEntrada = {
  type: 'object',
  apiName: 'GobernadorMercadoEntrada',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gobernadorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GobernadorMercadoEntrada',
  },
} satisfies GobernadorMercadoEntrada & { internalDoNotUseMetadata: { rid: string } } as GobernadorMercadoEntrada;
