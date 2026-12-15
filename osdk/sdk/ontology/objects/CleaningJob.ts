import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CertificationScan } from './CertificationScan.js';
import type { SafetyConcern } from './SafetyConcern.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type { RecleaningSchedule } from './RecleaningSchedule.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace CleaningJob {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'equipmentTag'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApprovalRequired'
    | 'scheduledStart'
    | 'status'
    | 'unspscCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly certificationScans: CertificationScan.ObjectSet;
    readonly governorDecisions: GovernorDecision.ObjectSet;
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly recleaningSchedules: RecleaningSchedule.ObjectSet;
    readonly safetyConcerns: SafetyConcern.ObjectSet;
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
     *   display name: 'EquipmentTag'
     */
    readonly equipmentTag: $PropType['string'] | undefined;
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
     *   display name: 'GovernorApprovalRequired'
     */
    readonly governorApprovalRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledStart'
     */
    readonly scheduledStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnspscCode'
     */
    readonly unspscCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CleaningJob, CleaningJob.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CleaningJob.Props = keyof CleaningJob.Props,
  > = $Osdk.Instance<CleaningJob, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CleaningJob.Props = keyof CleaningJob.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CleaningJob extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CleaningJob';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CleaningJob.ObjectSet;
    props: CleaningJob.Props;
    linksType: CleaningJob.Links;
    strictProps: CleaningJob.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CleaningJob';
    description: 'A scheduled or ad-hoc industrial equipment cleaning job assigned to a robotics actor.';
    displayName: 'Cleaning Job';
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
      certificationScans: $ObjectMetadata.Link<CertificationScan, true>;
      governorDecisions: $ObjectMetadata.Link<GovernorDecision, true>;
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      recleaningSchedules: $ObjectMetadata.Link<RecleaningSchedule, true>;
      safetyConcerns: $ObjectMetadata.Link<SafetyConcern, true>;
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
       *   display name: 'EquipmentTag'
       */
      equipmentTag: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernorApprovalRequired'
       */
      governorApprovalRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledStart'
       */
      scheduledStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnspscCode'
       */
      unspscCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CleaningJob';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CleaningJob = {
  type: 'object',
  apiName: 'CleaningJob',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CleaningJob',
  },
} satisfies CleaningJob & { internalDoNotUseMetadata: { rid: string } } as CleaningJob;
