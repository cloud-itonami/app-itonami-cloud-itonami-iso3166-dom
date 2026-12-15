import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProveedoresDelEstado } from './ProveedoresDelEstado.js';
import type { NormativaLey4725 } from './NormativaLey4725.js';
import type { GobernadorMercadoEntrada } from './GobernadorMercadoEntrada.js';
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

export namespace ContratacionPublica {
  export type PropertyKeys =
    | 'contratacionId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entidadContratante'
    | 'esReservadoMipyme'
    | 'executionMode'
    | 'faseActual'
    | 'fechaApertura'
    | 'gobernadorId'
    | 'governanceStatus'
    | 'presupuestoReferencial'
    | 'proveedorId'
    | 'tipoContratacion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly gobernador: $SingleLinkAccessor<GobernadorMercadoEntrada>;
    readonly normativasAplicables: NormativaLey4725.ObjectSet;
    readonly proveedores: $SingleLinkAccessor<ProveedoresDelEstado>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContratacionId'
     */
    readonly contratacionId: $PropType['string'];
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
     *   display name: 'EntidadContratante'
     */
    readonly entidadContratante: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EsReservadoMipyme'
     */
    readonly esReservadoMipyme: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FaseActual'
     */
    readonly faseActual: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FechaApertura'
     */
    readonly fechaApertura: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GobernadorId'
     */
    readonly gobernadorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PresupuestoReferencial'
     */
    readonly presupuestoReferencial: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProveedorId'
     */
    readonly proveedorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TipoContratacion'
     */
    readonly tipoContratacion: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ContratacionPublica, ContratacionPublica.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContratacionPublica.Props = keyof ContratacionPublica.Props,
  > = $Osdk.Instance<ContratacionPublica, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContratacionPublica.Props = keyof ContratacionPublica.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ContratacionPublica extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ContratacionPublica';
  primaryKeyApiName: 'contratacionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ContratacionPublica.ObjectSet;
    props: ContratacionPublica.Props;
    linksType: ContratacionPublica.Links;
    strictProps: ContratacionPublica.StrictProps;
    requiredProps: 'contratacionId';
    apiName: 'ContratacionPublica';
    description: 'A public-sector procurement process governed by Ley 47-25 de Contrataciones Públicas (28 July 2025) and its Reglamento Decreto 52-26. Tracks procurement type, phase, and awarded su';
    displayName: 'Contratación Pública';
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
      gobernador: $ObjectMetadata.Link<GobernadorMercadoEntrada, false>;
      normativasAplicables: $ObjectMetadata.Link<NormativaLey4725, true>;
      proveedores: $ObjectMetadata.Link<ProveedoresDelEstado, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'contratacionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContratacionId'
       */
      contratacionId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'EntidadContratante'
       */
      entidadContratante: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EsReservadoMipyme'
       */
      esReservadoMipyme: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FaseActual'
       */
      faseActual: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FechaApertura'
       */
      fechaApertura: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GobernadorId'
       */
      gobernadorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PresupuestoReferencial'
       */
      presupuestoReferencial: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProveedorId'
       */
      proveedorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TipoContratacion'
       */
      tipoContratacion: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ContratacionPublica';
    status: 'ACTIVE';
    titleProperty: 'contratacionId';
    type: 'object';
    visibility: undefined;
  };
}

export const ContratacionPublica = {
  type: 'object',
  apiName: 'ContratacionPublica',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'contratacionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ContratacionPublica',
  },
} satisfies ContratacionPublica & { internalDoNotUseMetadata: { rid: string } } as ContratacionPublica;
