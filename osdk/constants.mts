export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2153" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-215-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.telecomengineeringisco2153" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2153" as const;
export const ONTOLOGY_DISPLAY_NAME = "Telecommunications Engineering Governance" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 2153 ontology for community telecommunications engineers covering link design, spectrum governance, and RF physics compliance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/telecom-engineering-isco-2153-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TelecomEngineer": "entityId",
  "RadioLink": "entityId",
  "SpectrumAllocation": "entityId",
  "LinkMarginProposal": "entityId",
  "GovernanceDecision": "entityId",
  "PhysicsMeasurement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-engineer": {
    "objectType": "TelecomEngineer",
    "primaryKey": "entityId"
  },
  "submit-margin-proposal": {
    "objectType": "LinkMarginProposal",
    "primaryKey": "entityId"
  },
  "govern-proposal": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "record-physics-measurement": {
    "objectType": "PhysicsMeasurement",
    "primaryKey": "entityId"
  },
  "allocate-spectrum": {
    "objectType": "SpectrumAllocation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
