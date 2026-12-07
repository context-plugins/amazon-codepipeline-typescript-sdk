import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopPipelineExecutionInput = {
  /** The name of the pipeline to stop. */
  pipelineName: string;
  /**
   * The ID of the pipeline execution to be stopped in the current stage. Use the GetPipelineState
   * action to retrieve the current pipelineExecutionId.
   */
  pipelineExecutionId: string;
  /**
   * Use this option to stop the pipeline execution by abandoning, rather than finishing,
   * in-progress actions. This option can lead to failed or out-of-sequence tasks.
   */
  abandon?: boolean;
  /** Use this option to enter comments, such as the reason the pipeline was stopped. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopPipelineExecutionInputSchema: Schema<StopPipelineExecutionInput> =
  s.object<StopPipelineExecutionInput>(
    {
      pipelineName: s.string(),
      pipelineExecutionId: s.string(),
      abandon: s.optional(s.boolean()),
      reason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
