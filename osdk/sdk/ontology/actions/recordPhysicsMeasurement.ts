import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPhysicsMeasurement {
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
    measuredFrequencyMhz: {
      displayName: 'MeasuredFrequencyMhz';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measuredMarginDb: {
      displayName: 'MeasuredMarginDb';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementTimestamp: {
      displayName: 'MeasurementTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    probeId: {
      displayName: 'ProbeId';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Logs a physical-AI probe measurement for RF link validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredFrequencyMhz: ActionParam.PrimitiveType<'double'>;

    readonly measuredMarginDb: ActionParam.PrimitiveType<'double'>;

    readonly measurementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly probeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a physical-AI probe measurement for RF link validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPhysicsMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPhysicsMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a physical-AI probe measurement for RF link validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} measuredFrequencyMhz
 * @param {ActionParam.PrimitiveType<"double">} measuredMarginDb
 * @param {ActionParam.PrimitiveType<"timestamp">} measurementTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [probeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPhysicsMeasurement extends ActionDefinition<recordPhysicsMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPhysicsMeasurement';
    description: 'Logs a physical-AI probe measurement for RF link validation.';
    displayName: 'Record Physics Measurement';
    modifiedEntities: {
      PhysicsMeasurement: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPhysicsMeasurement.ParamsDefinition;
    rid: 'ri.action.record-physics-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-physics-measurement';

    signatures: recordPhysicsMeasurement.Signatures;
  };
  apiName: 'recordPhysicsMeasurement';
  type: 'action';
  unsanitizedApiName: 'record-physics-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPhysicsMeasurement: recordPhysicsMeasurement = {
  apiName: 'recordPhysicsMeasurement',
  type: 'action',
  unsanitizedApiName: 'record-physics-measurement',
  osdkMetadata: $osdkMetadata,
};
