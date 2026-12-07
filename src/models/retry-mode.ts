import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method that you want to configure for automatic stage retry on stage failure. You can specify
 * to retry only failed action in the stage or all actions in the stage.
 */
export const RetryMode = {
  FailedActions: "FAILED_ACTIONS",
  AllActions: "ALL_ACTIONS",
} as const;
export type RetryMode = (typeof RetryMode)[keyof typeof RetryMode] | (string & {});

export const retryModeSchema: EnumSchema<RetryMode> = s.enumOf<RetryMode>(RetryMode);
