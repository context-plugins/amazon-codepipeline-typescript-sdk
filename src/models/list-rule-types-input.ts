import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleOwnerFilterSchema, type RuleOwnerFilter } from "./rule-owner-filter.js";

export type ListRuleTypesInput = {
  /** The rule owner to filter on. */
  ruleOwnerFilter?: RuleOwnerFilter;
  /** The rule Region to filter on. */
  regionFilter?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRuleTypesInputSchema: Schema<ListRuleTypesInput> = s.object<ListRuleTypesInput>(
  {
    ruleOwnerFilter: s.optional(s.lazy(() => ruleOwnerFilterSchema)),
    regionFilter: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
