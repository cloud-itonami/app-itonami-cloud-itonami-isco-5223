import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateInventoryRestock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastRestockDate: {
      displayName: 'LastRestockDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    productName: {
      displayName: 'ProductName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityOnHand: {
      displayName: 'QuantityOnHand';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    skuCode: {
      displayName: 'SkuCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitPrice: {
      displayName: 'UnitPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Update the quantity on hand and last restock date for a sales floor inventory item.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRestockDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly quantityOnHand?: ActionParam.PrimitiveType<'integer'> | null;

    readonly skuCode: ActionParam.PrimitiveType<'string'>;

    readonly unitPrice: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the quantity on hand and last restock date for a sales floor inventory item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateInventoryRestock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateInventoryRestock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the quantity on hand and last restock date for a sales floor inventory item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestockDate]
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"integer">} [quantityOnHand]
 * @param {ActionParam.PrimitiveType<"string">} skuCode
 * @param {ActionParam.PrimitiveType<"double">} unitPrice
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateInventoryRestock extends ActionDefinition<updateInventoryRestock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateInventoryRestock';
    description: 'Update the quantity on hand and last restock date for a sales floor inventory item.';
    displayName: 'Update Inventory Restock';
    modifiedEntities: {
      SalesFloorInventory: {
        created: true;
        modified: false;
      };
    };
    parameters: updateInventoryRestock.ParamsDefinition;
    rid: 'ri.action.update-inventory-restock';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-inventory-restock';

    signatures: updateInventoryRestock.Signatures;
  };
  apiName: 'updateInventoryRestock';
  type: 'action';
  unsanitizedApiName: 'update-inventory-restock';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateInventoryRestock: updateInventoryRestock = {
  apiName: 'updateInventoryRestock',
  type: 'action',
  unsanitizedApiName: 'update-inventory-restock',
  osdkMetadata: $osdkMetadata,
};
