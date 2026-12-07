import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleTypeSchema, type RuleType } from "./rule-type.js";

export type ListRuleTypesOutput = {
  /** Lists the rules that are configured for the condition. */
  ruleTypes: RuleType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRuleTypesOutputSchema: Schema<ListRuleTypesOutput> = s.object<ListRuleTypesOutput>(
  {
    ruleTypes: s.array(s.lazy(() => ruleTypeSchema)),
  },
  { additionalProperties: s.json() },
);
