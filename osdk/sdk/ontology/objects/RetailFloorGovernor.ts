import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RobotActionProposal } from './RobotActionProposal.js';
import type { ShopOperatorProfile } from './ShopOperatorProfile.js';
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

export namespace RetailFloorGovernor {
  export type PropertyKeys =
    | 'active'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorLevel'
    | 'humanSignoffRequired'
    | 'lastPolicyUpdate'
    | 'storeOpeningHours'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governedProposals: RobotActionProposal.ObjectSet;
    readonly reviewingOperator: $SingleLinkAccessor<ShopOperatorProfile>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Active'
     */
    readonly active: $PropType['boolean'] | undefined;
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
     *   display name: 'GovernorLevel'
     */
    readonly governorLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HumanSignoffRequired'
     */
    readonly humanSignoffRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastPolicyUpdate'
     */
    readonly lastPolicyUpdate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StoreOpeningHours'
     */
    readonly storeOpeningHours: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RetailFloorGovernor, RetailFloorGovernor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RetailFloorGovernor.Props = keyof RetailFloorGovernor.Props,
  > = $Osdk.Instance<RetailFloorGovernor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RetailFloorGovernor.Props = keyof RetailFloorGovernor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RetailFloorGovernor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RetailFloorGovernor';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RetailFloorGovernor.ObjectSet;
    props: RetailFloorGovernor.Props;
    linksType: RetailFloorGovernor.Links;
    strictProps: RetailFloorGovernor.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RetailFloorGovernor';
    description: 'The independent governance actor that gates robot-proposed actions on the sales floor, enforcing safety and operational policies.';
    displayName: 'Retail Floor Governor';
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
      governedProposals: $ObjectMetadata.Link<RobotActionProposal, true>;
      reviewingOperator: $ObjectMetadata.Link<ShopOperatorProfile, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Active'
       */
      active: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GovernorLevel'
       */
      governorLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HumanSignoffRequired'
       */
      humanSignoffRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastPolicyUpdate'
       */
      lastPolicyUpdate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StoreOpeningHours'
       */
      storeOpeningHours: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RetailFloorGovernor';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RetailFloorGovernor = {
  type: 'object',
  apiName: 'RetailFloorGovernor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RetailFloorGovernor',
  },
} satisfies RetailFloorGovernor & { internalDoNotUseMetadata: { rid: string } } as RetailFloorGovernor;
