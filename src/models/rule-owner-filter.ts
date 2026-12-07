import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The rule owner to filter on. */
export const RuleOwnerFilter = {
  Aws: "AWS",
} as const;
export type RuleOwnerFilter = (typeof RuleOwnerFilter)[keyof typeof RuleOwnerFilter] | (string & {});

export const ruleOwnerFilterSchema: EnumSchema<RuleOwnerFilter> = s.enumOf<RuleOwnerFilter>(RuleOwnerFilter);
