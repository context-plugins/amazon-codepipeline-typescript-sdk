import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusStageConditionsExecutionSchema,
  type StatusStageConditionsExecution,
} from "./status-stage-conditions-execution.js";

export type StageConditionsExecution = {
  /** The status of a run of a condition for a stage. */
  status?: StatusStageConditionsExecution;
  /** A summary of the run of the condition for a stage. */
  summary?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageConditionsExecutionSchema: Schema<StageConditionsExecution> =
  s.object<StageConditionsExecution>(
    {
      status: s.optional(s.lazy(() => statusStageConditionsExecutionSchema)),
      summary: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
