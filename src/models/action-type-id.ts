import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";
import { ownerSchema, type Owner } from "./owner.js";

export type ActionTypeId = {
  /**
   * A category defines what kind of action can be taken in the stage, and constrains the provider
   * type for the action. Valid categories are limited to one of the following values. Source Build
   * Test Deploy Invoke Approval Compute
   */
  category: Category;
  /**
   * The creator of the action being called. There are three valid values for the Owner field in the
   * action category section within your pipeline structure: AWS, ThirdParty, and Custom. For more
   * information, see Valid Action Types and Providers in CodePipeline .
   */
  owner: Owner;
  /**
   * The provider of the service being called by the action. Valid providers are determined by the
   * action category. For example, an action in the Deploy category type might have a provider of
   * CodeDeploy, which would be specified as CodeDeploy. For more information, see Valid Action
   * Types and Providers in CodePipeline .
   */
  provider: string;
  /** A string that describes the action version. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTypeIdSchema: Schema<ActionTypeId> = s.object<ActionTypeId>(
  {
    category: categorySchema,
    owner: ownerSchema,
    provider: s.string(),
    version: s.string(),
  },
  { additionalProperties: s.json() },
);
