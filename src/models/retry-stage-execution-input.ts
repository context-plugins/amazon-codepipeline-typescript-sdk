import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retryModeRetryStageExecutionInputSchema,
  type RetryModeRetryStageExecutionInput,
} from "./retry-mode-retry-stage-execution-input.js";

export type RetryStageExecutionInput = {
  /** The name of the pipeline that contains the failed stage. */
  pipelineName: string;
  /** The name of the failed stage to be retried. */
  stageName: string;
  /**
   * The ID of the pipeline execution in the failed stage to be retried. Use the GetPipelineState
   * action to retrieve the current pipelineExecutionId of the failed stage
   */
  pipelineExecutionId: string;
  /** The scope of the retry attempt. */
  retryMode: RetryModeRetryStageExecutionInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryStageExecutionInputSchema: Schema<RetryStageExecutionInput> =
  s.object<RetryStageExecutionInput>(
    {
      pipelineName: s.string(),
      stageName: s.string(),
      pipelineExecutionId: s.string(),
      retryMode: retryModeRetryStageExecutionInputSchema,
    },
    { additionalProperties: s.json() },
  );
