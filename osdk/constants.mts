export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-unspsc-73" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-unspsc-7-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.industrialcleaningcertification" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiUnspsc73" as const;
export const ONTOLOGY_DISPLAY_NAME = "Industrial Cleaning & Certification Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent industrial equipment-cleaning and post-clean certification contractor operating under a governor-gated robotics actor with append-only audit ledger." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/industrial-cleaning-certification-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CleaningJob": "entityId",
  "CertificationScan": "entityId",
  "SafetyConcern": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "RecleaningSchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-cleaning-completion": {
    "objectType": "CleaningJob",
    "primaryKey": "entityId"
  },
  "certification-scan": {
    "objectType": "CertificationScan",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "schedule-recleaning": {
    "objectType": "RecleaningSchedule",
    "primaryKey": "entityId"
  },
  "governor-decide": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
