import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionExecutionSchema, type ConditionExecution } from "./condition-execution.js";
import { ruleStateSchema, type RuleState } from "./rule-state.js";

export type ConditionState = {
  latestExecution?: ConditionExecution;
  /** The state of the rules for the condition. */
  ruleStates?: RuleState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionStateSchema: Schema<ConditionState> = s.object<ConditionState>(
  {
    latestExecution: s.optional(s.lazy(() => conditionExecutionSchema)),
    ruleStates: s.optional(s.array(s.lazy(() => ruleStateSchema))),
  },
  { additionalProperties: s.json() },
);
