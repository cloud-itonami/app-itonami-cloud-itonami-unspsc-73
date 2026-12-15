import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleRecleaning {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confirmed: {
      displayName: 'Confirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    originalJobId: {
      displayName: 'OriginalJobId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    proposedDate: {
      displayName: 'ProposedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    triggerReason: {
      displayName: 'TriggerReason';
      multiplicity: false;
      nullable: false;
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
   * Propose a recleaning operation for a job that failed certification or had a safety concern.
   */
  export interface Params {
    readonly confirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originalJobId: ActionParam.PrimitiveType<'string'>;

    readonly priority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly proposedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly triggerReason: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a recleaning operation for a job that failed certification or had a safety concern.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleRecleaning.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleRecleaning.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a recleaning operation for a job that failed certification or had a safety concern.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [confirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originalJobId
 * @param {ActionParam.PrimitiveType<"integer">} [priority]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedDate
 * @param {ActionParam.PrimitiveType<"string">} triggerReason
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleRecleaning extends ActionDefinition<scheduleRecleaning.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleRecleaning';
    description: 'Propose a recleaning operation for a job that failed certification or had a safety concern.';
    displayName: 'Schedule Recleaning';
    modifiedEntities: {
      RecleaningSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleRecleaning.ParamsDefinition;
    rid: 'ri.action.schedule-recleaning';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-recleaning';

    signatures: scheduleRecleaning.Signatures;
  };
  apiName: 'scheduleRecleaning';
  type: 'action';
  unsanitizedApiName: 'schedule-recleaning';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleRecleaning: scheduleRecleaning = {
  apiName: 'scheduleRecleaning',
  type: 'action',
  unsanitizedApiName: 'schedule-recleaning',
  osdkMetadata: $osdkMetadata,
};
