import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionStateSchema, type ActionState } from "./action-state.js";
import { retryStageMetadataSchema, type RetryStageMetadata } from "./retry-stage-metadata.js";
import { stageConditionStateSchema, type StageConditionState } from "./stage-condition-state.js";
import { stageExecutionSchema, type StageExecution } from "./stage-execution.js";
import { transitionStateSchema, type TransitionState } from "./transition-state.js";

export type StageState = {
  /** The name of the stage. */
  stageName?: string;
  inboundExecution?: StageExecution;
  /** The inbound executions for a stage. */
  inboundExecutions?: StageExecution[];
  inboundTransitionState?: TransitionState;
  /** The state of the stage. */
  actionStates?: ActionState[];
  latestExecution?: StageExecution;
  beforeEntryConditionState?: StageConditionState;
  onSuccessConditionState?: StageConditionState;
  onFailureConditionState?: StageConditionState;
  retryStageMetadata?: RetryStageMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageStateSchema: Schema<StageState> = s.object<StageState>(
  {
    stageName: s.optional(s.string()),
    inboundExecution: s.optional(s.lazy(() => stageExecutionSchema)),
    inboundExecutions: s.optional(s.array(s.lazy(() => stageExecutionSchema))),
    inboundTransitionState: s.optional(s.lazy(() => transitionStateSchema)),
    actionStates: s.optional(s.array(s.lazy(() => actionStateSchema))),
    latestExecution: s.optional(s.lazy(() => stageExecutionSchema)),
    beforeEntryConditionState: s.optional(s.lazy(() => stageConditionStateSchema)),
    onSuccessConditionState: s.optional(s.lazy(() => stageConditionStateSchema)),
    onFailureConditionState: s.optional(s.lazy(() => stageConditionStateSchema)),
    retryStageMetadata: s.optional(s.lazy(() => retryStageMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
