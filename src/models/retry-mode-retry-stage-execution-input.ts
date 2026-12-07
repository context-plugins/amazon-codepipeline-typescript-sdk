import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scope of the retry attempt. */
export const RetryModeRetryStageExecutionInput = {
  FailedActions: "FAILED_ACTIONS",
  AllActions: "ALL_ACTIONS",
} as const;
export type RetryModeRetryStageExecutionInput =
  | (typeof RetryModeRetryStageExecutionInput)[keyof typeof RetryModeRetryStageExecutionInput]
  | (string & {});

export const retryModeRetryStageExecutionInputSchema: EnumSchema<RetryModeRetryStageExecutionInput> =
  s.enumOf<RetryModeRetryStageExecutionInput>(RetryModeRetryStageExecutionInput);
