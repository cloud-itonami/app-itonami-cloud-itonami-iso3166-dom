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

export namespace NormativaLey4725 {
  export type PropertyKeys =
    | 'articulo'
    | 'contratacionId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fechaVigencia'
    | 'fuenteNormativa'
    | 'governanceStatus'
    | 'normativaId'
    | 'titulo'
    | 'updatedAt'
    | 'validationDigest'
    | 'vigencia';

  export interface Links {
    readonly contrataciones: $SingleLinkAccessor<ContratacionPublica>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Articulo'
     */
    readonly articulo: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContratacionId'
     */
    readonly contratacionId: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FechaVigencia'
     */
    readonly fechaVigencia: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FuenteNormativa'
     */
    readonly fuenteNormativa: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NormativaId'
     */
    readonly normativaId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Titulo'
     */
    readonly titulo: $PropType['string'] | undefined;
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
     *   display name: 'Vigencia'
     */
    readonly vigencia: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<NormativaLey4725, NormativaLey4725.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NormativaLey4725.Props = keyof NormativaLey4725.Props,
  > = $Osdk.Instance<NormativaLey4725, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NormativaLey4725.Props = keyof NormativaLey4725.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NormativaLey4725 extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NormativaLey4725';
  primaryKeyApiName: 'normativaId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NormativaLey4725.ObjectSet;
    props: NormativaLey4725.Props;
    linksType: NormativaLey4725.Links;
    strictProps: NormativaLey4725.StrictProps;
    requiredProps: 'normativaId';
    apiName: 'NormativaLey4725';
    description: 'A regulatory provision from Ley 47-25 de Contrataciones Públicas or its Reglamento Decreto 52-26. Used to validate procurement compliance rules.';
    displayName: 'Normativa Ley 47-25';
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
      contrataciones: $ObjectMetadata.Link<ContratacionPublica, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'normativaId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Articulo'
       */
      articulo: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContratacionId'
       */
      contratacionId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FechaVigencia'
       */
      fechaVigencia: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FuenteNormativa'
       */
      fuenteNormativa: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NormativaId'
       */
      normativaId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Titulo'
       */
      titulo: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Vigencia'
       */
      vigencia: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.NormativaLey4725';
    status: 'ACTIVE';
    titleProperty: 'normativaId';
    type: 'object';
    visibility: undefined;
  };
}

export const NormativaLey4725 = {
  type: 'object',
  apiName: 'NormativaLey4725',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'normativaId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NormativaLey4725',
  },
} satisfies NormativaLey4725 & { internalDoNotUseMetadata: { rid: string } } as NormativaLey4725;
