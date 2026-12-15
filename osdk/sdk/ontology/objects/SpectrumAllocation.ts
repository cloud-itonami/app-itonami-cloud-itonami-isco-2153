import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RadioLink } from './RadioLink.js';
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

export namespace SpectrumAllocation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'expiryDate'
    | 'frequencyRangeEndMhz'
    | 'frequencyRangeStartMhz'
    | 'governanceStatus'
    | 'grantNumber'
    | 'issuingAuthority'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly linkedRadioLinks: $SingleLinkAccessor<RadioLink>;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FrequencyRangeEndMhz'
     */
    readonly frequencyRangeEndMhz: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FrequencyRangeStartMhz'
     */
    readonly frequencyRangeStartMhz: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantNumber'
     */
    readonly grantNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingAuthority'
     */
    readonly issuingAuthority: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SpectrumAllocation, SpectrumAllocation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SpectrumAllocation.Props = keyof SpectrumAllocation.Props,
  > = $Osdk.Instance<SpectrumAllocation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SpectrumAllocation.Props = keyof SpectrumAllocation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SpectrumAllocation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SpectrumAllocation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SpectrumAllocation.ObjectSet;
    props: SpectrumAllocation.Props;
    linksType: SpectrumAllocation.Links;
    strictProps: SpectrumAllocation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SpectrumAllocation';
    description: 'A regulatory spectrum grant defining frequency ranges and usage conditions.';
    displayName: 'Spectrum Allocation';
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
      linkedRadioLinks: $ObjectMetadata.Link<RadioLink, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrequencyRangeEndMhz'
       */
      frequencyRangeEndMhz: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrequencyRangeStartMhz'
       */
      frequencyRangeStartMhz: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantNumber'
       */
      grantNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingAuthority'
       */
      issuingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SpectrumAllocation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SpectrumAllocation = {
  type: 'object',
  apiName: 'SpectrumAllocation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SpectrumAllocation',
  },
} satisfies SpectrumAllocation & { internalDoNotUseMetadata: { rid: string } } as SpectrumAllocation;
