import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ContratacionPublica } from './ContratacionPublica.js';
import type { RegistroMercantil } from './RegistroMercantil.js';
import type { AuditoriaCumplimiento } from './AuditoriaCumplimiento.js';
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

export namespace ProveedoresDelEstado {
  export type PropertyKeys =
    | 'categoriaRpe'
    | 'createdAt'
    | 'egressPermitted'
    | 'esMipyme'
    | 'estadoRegistro'
    | 'executionMode'
    | 'governanceStatus'
    | 'proveedorId'
    | 'razonSocial'
    | 'registroMercantilNumber'
    | 'rncNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditorias: AuditoriaCumplimiento.ObjectSet;
    readonly contrataciones: ContratacionPublica.ObjectSet;
    readonly registrosMercantiles: RegistroMercantil.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CategoriaRpe'
     */
    readonly categoriaRpe: $PropType['string'] | undefined;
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
     *   display name: 'EsMipyme'
     */
    readonly esMipyme: $PropType['boolean'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProveedorId'
     */
    readonly proveedorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RazonSocial'
     */
    readonly razonSocial: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistroMercantilNumber'
     */
    readonly registroMercantilNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RncNumber'
     */
    readonly rncNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProveedoresDelEstado, ProveedoresDelEstado.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProveedoresDelEstado.Props = keyof ProveedoresDelEstado.Props,
  > = $Osdk.Instance<ProveedoresDelEstado, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProveedoresDelEstado.Props = keyof ProveedoresDelEstado.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProveedoresDelEstado extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProveedoresDelEstado';
  primaryKeyApiName: 'proveedorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProveedoresDelEstado.ObjectSet;
    props: ProveedoresDelEstado.Props;
    linksType: ProveedoresDelEstado.Links;
    strictProps: ProveedoresDelEstado.StrictProps;
    requiredProps: 'proveedorId';
    apiName: 'ProveedoresDelEstado';
    description: 'A supplier entity registered in the RPE (Registro de Proveedores del Estado) maintained by DGCP under Ley 47-25 Art. 172. Tracks registration status, category, and eligibility for';
    displayName: 'Registro de Proveedores del Estado (RPE)';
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
      auditorias: $ObjectMetadata.Link<AuditoriaCumplimiento, true>;
      contrataciones: $ObjectMetadata.Link<ContratacionPublica, true>;
      registrosMercantiles: $ObjectMetadata.Link<RegistroMercantil, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'proveedorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CategoriaRpe'
       */
      categoriaRpe: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EsMipyme'
       */
      esMipyme: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProveedorId'
       */
      proveedorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RazonSocial'
       */
      razonSocial: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistroMercantilNumber'
       */
      registroMercantilNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RncNumber'
       */
      rncNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProveedoresDelEstado';
    status: 'ACTIVE';
    titleProperty: 'proveedorId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProveedoresDelEstado = {
  type: 'object',
  apiName: 'ProveedoresDelEstado',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'proveedorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProveedoresDelEstado',
  },
} satisfies ProveedoresDelEstado & { internalDoNotUseMetadata: { rid: string } } as ProveedoresDelEstado;
