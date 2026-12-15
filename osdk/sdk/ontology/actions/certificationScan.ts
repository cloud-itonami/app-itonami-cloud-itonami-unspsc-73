import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certificationScan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cleaningJobId: {
      displayName: 'CleaningJobId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contaminationLevel: {
      displayName: 'ContaminationLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    evidenceHash: {
      displayName: 'EvidenceHash';
      multiplicity: false;
      nullable: true;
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
    pass: {
      displayName: 'Pass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scanTimestamp: {
      displayName: 'ScanTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Initiate a post-clean certification scan for a completed cleaning job.
   */
  export interface Params {
    readonly cleaningJobId: ActionParam.PrimitiveType<'string'>;

    readonly contaminationLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly pass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scanTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a post-clean certification scan for a completed cleaning job.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certificationScan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certificationScan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a post-clean certification scan for a completed cleaning job.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cleaningJobId
 * @param {ActionParam.PrimitiveType<"double">} contaminationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [evidenceHash]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [pass]
 * @param {ActionParam.PrimitiveType<"timestamp">} scanTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certificationScan extends ActionDefinition<certificationScan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certificationScan';
    description: 'Initiate a post-clean certification scan for a completed cleaning job.';
    displayName: 'Certification Scan';
    modifiedEntities: {
      CertificationScan: {
        created: true;
        modified: false;
      };
    };
    parameters: certificationScan.ParamsDefinition;
    rid: 'ri.action.certification-scan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certification-scan';

    signatures: certificationScan.Signatures;
  };
  apiName: 'certificationScan';
  type: 'action';
  unsanitizedApiName: 'certification-scan';
  osdkMetadata: typeof $osdkMetadata;
}

export const certificationScan: certificationScan = {
  apiName: 'certificationScan',
  type: 'action',
  unsanitizedApiName: 'certification-scan',
  osdkMetadata: $osdkMetadata,
};
