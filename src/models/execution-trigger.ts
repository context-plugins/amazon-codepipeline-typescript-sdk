import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { triggerTypeSchema, type TriggerType } from "./trigger-type.js";

export type ExecutionTrigger = {
  /**
   * The type of change-detection method, command, or user interaction that started a pipeline
   * execution.
   */
  triggerType?: TriggerType;
  /**
   * Detail related to the event that started a pipeline execution, such as the webhook ARN of the
   * webhook that triggered the pipeline execution or the user ARN for a user-initiated
   * start-pipeline-execution CLI command.
   */
  triggerDetail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionTriggerSchema: Schema<ExecutionTrigger> = s.object<ExecutionTrigger>(
  {
    triggerType: s.optional(s.lazy(() => triggerTypeSchema)),
    triggerDetail: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
