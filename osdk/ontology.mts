import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5223 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShelfScanRecord = defineObject({
  apiName: "ShelfScanRecord",
  displayName: "Shelf Scan Record",
  pluralDisplayName: "Shelf Scan Records",
  description: "A single scan event produced by the shelf-scanning robot, capturing stock level, price-tag verification, and restock flagging for a specific shelf position.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aisleCode: str(),
    shelfPosition: int(),
    stockLevel: int(),
    priceTagVerified: bool(),
    restockFlagged: bool(),
    scanTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRetailFloorGovernor = defineObject({
  apiName: "RetailFloorGovernor",
  displayName: "Retail Floor Governor",
  pluralDisplayName: "Retail Floor Governors",
  description: "The independent governance actor that gates robot-proposed actions on the sales floor, enforcing safety and operational policies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorLevel: str(),
    humanSignoffRequired: bool(),
    storeOpeningHours: str(),
    lastPolicyUpdate: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotActionProposal = defineObject({
  apiName: "RobotActionProposal",
  displayName: "Robot Action Proposal",
  pluralDisplayName: "Robot Action Proposals",
  description: "An action proposed by the shelf-scanning robot or its actor, pending governor approval before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    riskLevel: str(),
    proposedBy: str(),
    proposalTimestamp: ts(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesFloorInventory = defineObject({
  apiName: "SalesFloorInventory",
  displayName: "Sales Floor Inventory",
  pluralDisplayName: "Sales Floor Inventorys",
  description: "The shop's own inventory record for a product on the sales floor, maintained independently of any closed SaaS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    skuCode: str(),
    unitPrice: dbl(),
    quantityOnHand: int(),
    lastRestockDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger documenting a governance decision, robot action, or human sign-off event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    eventTimestamp: ts(),
    details: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShopOperatorProfile = defineObject({
  apiName: "ShopOperatorProfile",
  displayName: "Shop Operator Profile",
  pluralDisplayName: "Shop Operator Profiles",
  description: "Profile of the human shop operator who oversees the retail floor, reviews governor escalations, and manages the independent business.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    shopId: str(),
    signoffAuthority: bool(),
    lastActive: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernorGatesAction = defineLink({
  apiName: "governorGatesAction",
  one: {
    object: objRetailFloorGovernor,
    metadata: {
      apiName: "governedProposals",
      displayName: "governedProposals",
      pluralDisplayName: "governedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotActionProposal,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScanFeedsInventory = defineLink({
  apiName: "scanFeedsInventory",
  one: {
    object: objShelfScanRecord,
    metadata: {
      apiName: "scanRecords",
      displayName: "scanRecords",
      pluralDisplayName: "scanRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesFloorInventory,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActionLoggedInLedger = defineLink({
  apiName: "actionLoggedInLedger",
  one: {
    object: objRobotActionProposal,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceProposal",
      displayName: "sourceProposal",
      pluralDisplayName: "sourceProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorReviewsGovernor = defineLink({
  apiName: "operatorReviewsGovernor",
  one: {
    object: objShopOperatorProfile,
    metadata: {
      apiName: "managedGovernors",
      displayName: "managedGovernors",
      pluralDisplayName: "managedGovernors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetailFloorGovernor,
    metadata: {
      apiName: "reviewingOperator",
      displayName: "reviewingOperator",
      pluralDisplayName: "reviewingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSignsOffAction = defineLink({
  apiName: "operatorSignsOffAction",
  one: {
    object: objShopOperatorProfile,
    metadata: {
      apiName: "signedOffProposals",
      displayName: "signedOffProposals",
      pluralDisplayName: "signedOffProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotActionProposal,
    metadata: {
      apiName: "signoffOperator",
      displayName: "signoffOperator",
      pluralDisplayName: "signoffOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveGovernorPolicy = defineCreateObjectAction({
  objectType: objRetailFloorGovernor,
  apiName: "approve-governor-policy",
  displayName: "Approve Governor Policy",
  description: "Update the governor's policy configuration, including risk thresholds and human sign-off requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorLevel: reqStr(),
    humanSignoffRequired: reqBool(),
    storeOpeningHours: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRobotProposal = defineCreateObjectAction({
  objectType: objRobotActionProposal,
  apiName: "submit-robot-proposal",
  displayName: "Submit Robot Action Proposal",
  description: "Create a new action proposal from the shelf-scanning robot for governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    riskLevel: reqStr(),
    proposedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignOffHighRiskAction = defineCreateObjectAction({
  objectType: objRobotActionProposal,
  apiName: "sign-off-high-risk-action",
  displayName: "Sign Off High-Risk Action",
  description: "Human operator approves a high or safety-critical robot action proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    riskLevel: reqStr(),
    proposedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordShelfScan = defineCreateObjectAction({
  objectType: objShelfScanRecord,
  apiName: "record-shelf-scan",
  displayName: "Record Shelf Scan",
  description: "Log a new shelf scan event from the robot including stock level and price verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aisleCode: reqStr(),
    shelfPosition: reqInt(),
    stockLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateInventoryRestock = defineCreateObjectAction({
  objectType: objSalesFloorInventory,
  apiName: "update-inventory-restock",
  displayName: "Update Inventory Restock",
  description: "Update the quantity on hand and last restock date for a sales floor inventory item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productName: reqStr(),
    skuCode: reqStr(),
    unitPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Record an immutable audit event in the ledger for traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
