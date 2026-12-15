import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitMarginProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calculationTimestamp: {
      displayName: 'CalculationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    physicsModelVersion: {
      displayName: 'PhysicsModelVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposedCarrierFrequencyMhz: {
      displayName: 'ProposedCarrierFrequencyMhz';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    proposedMarginDb: {
      displayName: 'ProposedMarginDb';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Submits a link margin proposal for governance review against RF physics invariants.
   */
  export interface Params {
    readonly calculationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly physicsModelVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposedCarrierFrequencyMhz: ActionParam.PrimitiveType<'double'>;

    readonly proposedMarginDb: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a link margin proposal for governance review against RF physics invariants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitMarginProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitMarginProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a link margin proposal for governance review against RF physics invariants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} calculationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [physicsModelVersion]
 * @param {ActionParam.PrimitiveType<"double">} proposedCarrierFrequencyMhz
 * @param {ActionParam.PrimitiveType<"double">} proposedMarginDb
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitMarginProposal extends ActionDefinition<submitMarginProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitMarginProposal';
    description: 'Submits a link margin proposal for governance review against RF physics invariants.';
    displayName: 'Submit Margin Proposal';
    modifiedEntities: {
      LinkMarginProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitMarginProposal.ParamsDefinition;
    rid: 'ri.action.submit-margin-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-margin-proposal';

    signatures: submitMarginProposal.Signatures;
  };
  apiName: 'submitMarginProposal';
  type: 'action';
  unsanitizedApiName: 'submit-margin-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitMarginProposal: submitMarginProposal = {
  apiName: 'submitMarginProposal',
  type: 'action',
  unsanitizedApiName: 'submit-margin-proposal',
  osdkMetadata: $osdkMetadata,
};
