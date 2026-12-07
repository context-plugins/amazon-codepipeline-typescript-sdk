import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleExecutionResultSchema, type RuleExecutionResult } from "./rule-execution-result.js";

export type RuleExecutionOutput = {
  executionResult?: RuleExecutionResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleExecutionOutputSchema: Schema<RuleExecutionOutput> = s.object<RuleExecutionOutput>(
  {
    executionResult: s.optional(s.lazy(() => ruleExecutionResultSchema)),
  },
  { additionalProperties: s.json() },
);
