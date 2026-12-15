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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2153 under ADR-2608130100 and ADR-0093.",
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

export const objTelecomEngineer = defineObject({
  apiName: "TelecomEngineer",
  displayName: "Telecommunications Engineer",
  pluralDisplayName: "Telecommunications Engineers",
  description: "A licensed or community-registered engineer responsible for designing and maintaining telecommunications links.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    iscoCode: str(),
    licenseNumber: str(),
    registrationDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRadioLink = defineObject({
  apiName: "RadioLink",
  displayName: "Radio Link",
  pluralDisplayName: "Radio Links",
  description: "A registered point-to-point or point-to-multipoint RF link with spectrum and margin constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    linkName: str(),
    carrierFrequencyMhz: dbl(),
    minimumMarginDb: dbl(),
    bandwidthMhz: dbl(),
    registrationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpectrumAllocation = defineObject({
  apiName: "SpectrumAllocation",
  displayName: "Spectrum Allocation",
  pluralDisplayName: "Spectrum Allocations",
  description: "A regulatory spectrum grant defining frequency ranges and usage conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantNumber: str(),
    frequencyRangeStartMhz: dbl(),
    frequencyRangeEndMhz: dbl(),
    issuingAuthority: str(),
    expiryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLinkMarginProposal = defineObject({
  apiName: "LinkMarginProposal",
  displayName: "Link Margin Proposal",
  pluralDisplayName: "Link Margin Proposals",
  description: "A proposed link margin calculation subject to RF physics invariants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedMarginDb: dbl(),
    proposedCarrierFrequencyMhz: dbl(),
    calculationTimestamp: ts(),
    physicsModelVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "An approve or hold decision made by the governor on a link margin proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    decisionTimestamp: ts(),
    governorId: str(),
    humanApprovalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsMeasurement = defineObject({
  apiName: "PhysicsMeasurement",
  displayName: "Physics Measurement",
  pluralDisplayName: "Physics Measurements",
  description: "A physical measurement taken by the robotics probe for RF link validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measuredMarginDb: dbl(),
    measuredFrequencyMhz: dbl(),
    measurementTimestamp: ts(),
    probeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngineerManagesLink = defineLink({
  apiName: "engineerManagesLink",
  one: {
    object: objTelecomEngineer,
    metadata: {
      apiName: "managedLinks",
      displayName: "managedLinks",
      pluralDisplayName: "managedLinks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRadioLink,
    metadata: {
      apiName: "managingEngineer",
      displayName: "managingEngineer",
      pluralDisplayName: "managingEngineer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLinkUsesSpectrum = defineLink({
  apiName: "linkUsesSpectrum",
  one: {
    object: objRadioLink,
    metadata: {
      apiName: "spectrumAllocations",
      displayName: "spectrumAllocations",
      pluralDisplayName: "spectrumAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpectrumAllocation,
    metadata: {
      apiName: "linkedRadioLinks",
      displayName: "linkedRadioLinks",
      pluralDisplayName: "linkedRadioLinks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalForLink = defineLink({
  apiName: "proposalForLink",
  one: {
    object: objLinkMarginProposal,
    metadata: {
      apiName: "relatedLinks",
      displayName: "relatedLinks",
      pluralDisplayName: "relatedLinks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRadioLink,
    metadata: {
      apiName: "originatingProposal",
      displayName: "originatingProposal",
      pluralDisplayName: "originatingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionOnProposal = defineLink({
  apiName: "decisionOnProposal",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governedProposals",
      displayName: "governedProposals",
      pluralDisplayName: "governedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLinkMarginProposal,
    metadata: {
      apiName: "decidingDecision",
      displayName: "decidingDecision",
      pluralDisplayName: "decidingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeasurementOfProposal = defineLink({
  apiName: "measurementOfProposal",
  one: {
    object: objPhysicsMeasurement,
    metadata: {
      apiName: "supportingMeasurements",
      displayName: "supportingMeasurements",
      pluralDisplayName: "supportingMeasurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLinkMarginProposal,
    metadata: {
      apiName: "measuredProposal",
      displayName: "measuredProposal",
      pluralDisplayName: "measuredProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterEngineer = defineCreateObjectAction({
  objectType: objTelecomEngineer,
  apiName: "register-engineer",
  displayName: "Register Engineer",
  description: "Registers a new telecommunications engineer with ISCO-08 2153 classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    name: reqStr(),
    iscoCode: reqStr(),
    licenseNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitMarginProposal = defineCreateObjectAction({
  objectType: objLinkMarginProposal,
  apiName: "submit-margin-proposal",
  displayName: "Submit Margin Proposal",
  description: "Submits a link margin proposal for governance review against RF physics invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedMarginDb: reqDbl(),
    proposedCarrierFrequencyMhz: reqDbl(),
    calculationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernProposal = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "govern-proposal",
  displayName: "Govern Proposal",
  description: "Records a governor decision (approve or hold) on a submitted margin proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    decisionTimestamp: reqTs(),
    governorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPhysicsMeasurement = defineCreateObjectAction({
  objectType: objPhysicsMeasurement,
  apiName: "record-physics-measurement",
  displayName: "Record Physics Measurement",
  description: "Logs a physical-AI probe measurement for RF link validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measuredMarginDb: reqDbl(),
    measuredFrequencyMhz: reqDbl(),
    measurementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAllocateSpectrum = defineCreateObjectAction({
  objectType: objSpectrumAllocation,
  apiName: "allocate-spectrum",
  displayName: "Allocate Spectrum",
  description: "Registers a new spectrum allocation grant for use by radio links.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantNumber: reqStr(),
    frequencyRangeStartMhz: reqDbl(),
    frequencyRangeEndMhz: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
