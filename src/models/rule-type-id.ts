import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ownerRuleTypeIdSchema, type OwnerRuleTypeId } from "./owner-rule-type-id.js";

export type RuleTypeId = {
  /**
   * A category defines what kind of rule can be run in the stage, and constrains the provider type
   * for the rule. The valid category is Rule.
   *
   * @default "Rule"
   */
  category?: "Rule";
  /**
   * The creator of the rule being called. The valid value for the Owner field in the rule category
   * is AWS.
   */
  owner?: OwnerRuleTypeId;
  /**
   * The rule provider, such as the DeploymentWindow rule. For a list of rule provider names, see
   * the rules listed in the CodePipeline rule reference.
   */
  provider: string;
  /** A string that describes the rule version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleTypeIdSchema: Schema<RuleTypeId> = s.object<RuleTypeId>(
  {
    category: s.defaulted(s.literal("Rule"), "Rule"),
    owner: s.optional(s.lazy(() => ownerRuleTypeIdSchema)),
    provider: s.string(),
    version: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
