import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProveedoresDelEstado } from './ProveedoresDelEstado.js';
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

export namespace RegistroMercantil {
  export type PropertyKeys =
    | 'camaraComercio'
    | 'capitalSocial'
    | 'createdAt'
    | 'egressPermitted'
    | 'estadoRegistro'
    | 'executionMode'
    | 'fechaConstitucion'
    | 'governanceStatus'
    | 'nombreComercial'
    | 'proveedorId'
    | 'registroMercantilId'
    | 'tipoEntidad'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly proveedor: $SingleLinkAccessor<ProveedoresDelEstado>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CamaraComercio'
     */
    readonly camaraComercio: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapitalSocial'
     */
    readonly capitalSocial: $PropType['double'] | undefined;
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
     *   display name: 'EstadoRegistro'
     */
    readonly estadoRegistro: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FechaConstitucion'
     */
    readonly fechaConstitucion: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NombreComercial'
     */
    readonly nombreComercial: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProveedorId'
     */
    readonly proveedorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistroMercantilId'
     */
    readonly registroMercantilId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TipoEntidad'
     */
    readonly tipoEntidad: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegistroMercantil, RegistroMercantil.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegistroMercantil.Props = keyof RegistroMercantil.Props,
  > = $Osdk.Instance<RegistroMercantil, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegistroMercantil.Props = keyof RegistroMercantil.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegistroMercantil extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegistroMercantil';
  primaryKeyApiName: 'registroMercantilId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegistroMercantil.ObjectSet;
    props: RegistroMercantil.Props;
    linksType: RegistroMercantil.Links;
    strictProps: RegistroMercantil.StrictProps;
    requiredProps: 'registroMercantilId';
    apiName: 'RegistroMercantil';
    description: 'A commercial registration record from Cámara de Comercio y Producción, required for supplier eligibility under Ley 47-25. Tracks entity type, capital, and registration status.';
    displayName: 'Registro Mercantil';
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
      proveedor: $ObjectMetadata.Link<ProveedoresDelEstado, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registroMercantilId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CamaraComercio'
       */
      camaraComercio: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapitalSocial'
       */
      capitalSocial: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EstadoRegistro'
       */
      estadoRegistro: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FechaConstitucion'
       */
      fechaConstitucion: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NombreComercial'
       */
      nombreComercial: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProveedorId'
       */
      proveedorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistroMercantilId'
       */
      registroMercantilId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TipoEntidad'
       */
      tipoEntidad: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.RegistroMercantil';
    status: 'ACTIVE';
    titleProperty: 'registroMercantilId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegistroMercantil = {
  type: 'object',
  apiName: 'RegistroMercantil',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registroMercantilId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegistroMercantil',
  },
} satisfies RegistroMercantil & { internalDoNotUseMetadata: { rid: string } } as RegistroMercantil;
