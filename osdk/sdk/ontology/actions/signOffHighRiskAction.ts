import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace signOffHighRiskAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionType: {
      displayName: 'ActionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalTimestamp: {
      displayName: 'ProposalTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    proposedBy: {
      displayName: 'ProposedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskLevel: {
      displayName: 'RiskLevel';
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
   * Human operator approves a high or safety-critical robot action proposal.
   */
  export interface Params {
    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly proposedBy: ActionParam.PrimitiveType<'string'>;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Human operator approves a high or safety-critical robot action proposal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: signOffHighRiskAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<signOffHighRiskAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Human operator approves a high or safety-critical robot action proposal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorDecision]
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposalTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} proposedBy
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signOffHighRiskAction extends ActionDefinition<signOffHighRiskAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signOffHighRiskAction';
    description: 'Human operator approves a high or safety-critical robot action proposal.';
    displayName: 'Sign Off High-Risk Action';
    modifiedEntities: {
      RobotActionProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: signOffHighRiskAction.ParamsDefinition;
    rid: 'ri.action.sign-off-high-risk-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sign-off-high-risk-action';

    signatures: signOffHighRiskAction.Signatures;
  };
  apiName: 'signOffHighRiskAction';
  type: 'action';
  unsanitizedApiName: 'sign-off-high-risk-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const signOffHighRiskAction: signOffHighRiskAction = {
  apiName: 'signOffHighRiskAction',
  type: 'action',
  unsanitizedApiName: 'sign-off-high-risk-action',
  osdkMetadata: $osdkMetadata,
};
