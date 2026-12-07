import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The creator of the rule being called. The valid value for the Owner field in the rule category is
 * AWS.
 */
export const OwnerRuleTypeId = {
  Aws: "AWS",
} as const;
export type OwnerRuleTypeId = (typeof OwnerRuleTypeId)[keyof typeof OwnerRuleTypeId] | (string & {});

export const ownerRuleTypeIdSchema: EnumSchema<OwnerRuleTypeId> = s.enumOf<OwnerRuleTypeId>(OwnerRuleTypeId);
