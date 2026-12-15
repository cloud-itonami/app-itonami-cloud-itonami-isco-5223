import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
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
    governorLevel: {
      displayName: 'GovernorLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    humanSignoffRequired: {
      displayName: 'HumanSignoffRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastPolicyUpdate: {
      displayName: 'LastPolicyUpdate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    storeOpeningHours: {
      displayName: 'StoreOpeningHours';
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
   * Update the governor's policy configuration, including risk thresholds and human sign-off requirements.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorLevel: ActionParam.PrimitiveType<'string'>;

    readonly humanSignoffRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly lastPolicyUpdate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly storeOpeningHours: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the governor's policy configuration, including risk thresholds and human sign-off requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the governor's policy configuration, including risk thresholds and human sign-off requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorLevel
 * @param {ActionParam.PrimitiveType<"boolean">} humanSignoffRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPolicyUpdate]
 * @param {ActionParam.PrimitiveType<"string">} storeOpeningHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorPolicy extends ActionDefinition<approveGovernorPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorPolicy';
    description: "Update the governor's policy configuration, including risk thresholds and human sign-off requirements.";
    displayName: 'Approve Governor Policy';
    modifiedEntities: {
      RetailFloorGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorPolicy.ParamsDefinition;
    rid: 'ri.action.approve-governor-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-policy';

    signatures: approveGovernorPolicy.Signatures;
  };
  apiName: 'approveGovernorPolicy';
  type: 'action';
  unsanitizedApiName: 'approve-governor-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorPolicy: approveGovernorPolicy = {
  apiName: 'approveGovernorPolicy',
  type: 'action',
  unsanitizedApiName: 'approve-governor-policy',
  osdkMetadata: $osdkMetadata,
};
