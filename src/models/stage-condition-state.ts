import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionStateSchema, type ConditionState } from "./condition-state.js";
import {
  stageConditionsExecutionSchema,
  type StageConditionsExecution,
} from "./stage-conditions-execution.js";

export type StageConditionState = {
  latestExecution?: StageConditionsExecution;
  /** The states of the conditions for a run of a condition for a stage. */
  conditionStates?: ConditionState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageConditionStateSchema: Schema<StageConditionState> = s.object<StageConditionState>(
  {
    latestExecution: s.optional(s.lazy(() => stageConditionsExecutionSchema)),
    conditionStates: s.optional(s.array(s.lazy(() => conditionStateSchema))),
  },
  { additionalProperties: s.json() },
);
