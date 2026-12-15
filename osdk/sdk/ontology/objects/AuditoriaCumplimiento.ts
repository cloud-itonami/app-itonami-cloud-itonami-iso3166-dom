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

export namespace AuditoriaCumplimiento {
  export type PropertyKeys =
    | 'auditoriaId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fechaAuditoria'
    | 'governanceStatus'
    | 'observaciones'
    | 'proveedorId'
    | 'resultadoAuditoria'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificacionRegistroMercantil'
    | 'verificacionRnc'
    | 'verificacionRpe';

  export interface Links {
    readonly proveedor: $SingleLinkAccessor<ProveedoresDelEstado>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditoriaId'
     */
    readonly auditoriaId: $PropType['string'];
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
     *   display name: 'FechaAuditoria'
     */
    readonly fechaAuditoria: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Observaciones'
     */
    readonly observaciones: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProveedorId'
     */
    readonly proveedorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResultadoAuditoria'
     */
    readonly resultadoAuditoria: $PropType['string'] | undefined;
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
     *   display name: 'VerificacionRegistroMercantil'
     */
    readonly verificacionRegistroMercantil: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificacionRnc'
     */
    readonly verificacionRnc: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificacionRpe'
     */
    readonly verificacionRpe: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AuditoriaCumplimiento, AuditoriaCumplimiento.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuditoriaCumplimiento.Props = keyof AuditoriaCumplimiento.Props,
  > = $Osdk.Instance<AuditoriaCumplimiento, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuditoriaCumplimiento.Props = keyof AuditoriaCumplimiento.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AuditoriaCumplimiento extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AuditoriaCumplimiento';
  primaryKeyApiName: 'auditoriaId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AuditoriaCumplimiento.ObjectSet;
    props: AuditoriaCumplimiento.Props;
    linksType: AuditoriaCumplimiento.Links;
    strictProps: AuditoriaCumplimiento.StrictProps;
    requiredProps: 'auditoriaId';
    apiName: 'AuditoriaCumplimiento';
    description: "An audit record verifying a supplier's compliance with procurement requirements under Ley 47-25, including RPE, RNC, and Registro Mercantil checks.";
    displayName: 'Auditoría de Cumplimiento';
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
    primaryKeyApiName: 'auditoriaId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditoriaId'
       */
      auditoriaId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'FechaAuditoria'
       */
      fechaAuditoria: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Observaciones'
       */
      observaciones: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProveedorId'
       */
      proveedorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResultadoAuditoria'
       */
      resultadoAuditoria: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VerificacionRegistroMercantil'
       */
      verificacionRegistroMercantil: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificacionRnc'
       */
      verificacionRnc: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificacionRpe'
       */
      verificacionRpe: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.AuditoriaCumplimiento';
    status: 'ACTIVE';
    titleProperty: 'auditoriaId';
    type: 'object';
    visibility: undefined;
  };
}

export const AuditoriaCumplimiento = {
  type: 'object',
  apiName: 'AuditoriaCumplimiento',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'auditoriaId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AuditoriaCumplimiento',
  },
} satisfies AuditoriaCumplimiento & { internalDoNotUseMetadata: { rid: string } } as AuditoriaCumplimiento;
