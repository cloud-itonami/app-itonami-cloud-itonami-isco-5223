export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5223" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-522-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.retailfloorsalesisco5223" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5223" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Retail Floor Sales Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 5223 shop sales assistant practice where a shelf-scanning robot performs stock and price checks under a governor-gated actor, enabling small shops to own their sales and invent" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/retail-floor-sales-isco-5223-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShelfScanRecord": "entityId",
  "RetailFloorGovernor": "entityId",
  "RobotActionProposal": "entityId",
  "SalesFloorInventory": "entityId",
  "AuditLedgerEntry": "entityId",
  "ShopOperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-governor-policy": {
    "objectType": "RetailFloorGovernor",
    "primaryKey": "entityId"
  },
  "submit-robot-proposal": {
    "objectType": "RobotActionProposal",
    "primaryKey": "entityId"
  },
  "sign-off-high-risk-action": {
    "objectType": "RobotActionProposal",
    "primaryKey": "entityId"
  },
  "record-shelf-scan": {
    "objectType": "ShelfScanRecord",
    "primaryKey": "entityId"
  },
  "update-inventory-restock": {
    "objectType": "SalesFloorInventory",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
