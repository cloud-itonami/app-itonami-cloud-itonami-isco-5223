import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordShelfScan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aisleCode: {
      displayName: 'AisleCode';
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
    priceTagVerified: {
      displayName: 'PriceTagVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    restockFlagged: {
      displayName: 'RestockFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scanTimestamp: {
      displayName: 'ScanTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shelfPosition: {
      displayName: 'ShelfPosition';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    stockLevel: {
      displayName: 'StockLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Log a new shelf scan event from the robot including stock level and price verification.
   */
  export interface Params {
    readonly aisleCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly priceTagVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly restockFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scanTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shelfPosition: ActionParam.PrimitiveType<'integer'>;

    readonly stockLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new shelf scan event from the robot including stock level and price verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordShelfScan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordShelfScan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new shelf scan event from the robot including stock level and price verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aisleCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [priceTagVerified]
 * @param {ActionParam.PrimitiveType<"boolean">} [restockFlagged]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scanTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} shelfPosition
 * @param {ActionParam.PrimitiveType<"integer">} stockLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordShelfScan extends ActionDefinition<recordShelfScan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordShelfScan';
    description: 'Log a new shelf scan event from the robot including stock level and price verification.';
    displayName: 'Record Shelf Scan';
    modifiedEntities: {
      ShelfScanRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordShelfScan.ParamsDefinition;
    rid: 'ri.action.record-shelf-scan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-shelf-scan';

    signatures: recordShelfScan.Signatures;
  };
  apiName: 'recordShelfScan';
  type: 'action';
  unsanitizedApiName: 'record-shelf-scan';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordShelfScan: recordShelfScan = {
  apiName: 'recordShelfScan',
  type: 'action',
  unsanitizedApiName: 'record-shelf-scan',
  osdkMetadata: $osdkMetadata,
};
