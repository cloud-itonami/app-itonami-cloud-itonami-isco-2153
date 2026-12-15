import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RadioLink } from './RadioLink.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type { PhysicsMeasurement } from './PhysicsMeasurement.js';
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

export namespace LinkMarginProposal {
  export type PropertyKeys =
    | 'calculationTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'physicsModelVersion'
    | 'proposedCarrierFrequencyMhz'
    | 'proposedMarginDb'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly decidingDecision: $SingleLinkAccessor<GovernanceDecision>;
    readonly measuredProposal: $SingleLinkAccessor<PhysicsMeasurement>;
    readonly relatedLinks: RadioLink.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CalculationTimestamp'
     */
    readonly calculationTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhysicsModelVersion'
     */
    readonly physicsModelVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedCarrierFrequencyMhz'
     */
    readonly proposedCarrierFrequencyMhz: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedMarginDb'
     */
    readonly proposedMarginDb: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LinkMarginProposal, LinkMarginProposal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LinkMarginProposal.Props = keyof LinkMarginProposal.Props,
  > = $Osdk.Instance<LinkMarginProposal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LinkMarginProposal.Props = keyof LinkMarginProposal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LinkMarginProposal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LinkMarginProposal';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LinkMarginProposal.ObjectSet;
    props: LinkMarginProposal.Props;
    linksType: LinkMarginProposal.Links;
    strictProps: LinkMarginProposal.StrictProps;
    requiredProps: 'entityId';
    apiName: 'LinkMarginProposal';
    description: 'A proposed link margin calculation subject to RF physics invariants.';
    displayName: 'Link Margin Proposal';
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
      decidingDecision: $ObjectMetadata.Link<GovernanceDecision, false>;
      measuredProposal: $ObjectMetadata.Link<PhysicsMeasurement, false>;
      relatedLinks: $ObjectMetadata.Link<RadioLink, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CalculationTimestamp'
       */
      calculationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhysicsModelVersion'
       */
      physicsModelVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedCarrierFrequencyMhz'
       */
      proposedCarrierFrequencyMhz: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedMarginDb'
       */
      proposedMarginDb: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.LinkMarginProposal';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LinkMarginProposal = {
  type: 'object',
  apiName: 'LinkMarginProposal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LinkMarginProposal',
  },
} satisfies LinkMarginProposal & { internalDoNotUseMetadata: { rid: string } } as LinkMarginProposal;
