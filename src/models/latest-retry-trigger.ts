import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The latest trigger for a specific stage where manual or automatic retries have been made upon
 * stage failure.
 */
export const LatestRetryTrigger = {
  AutomatedStageRetry: "AutomatedStageRetry",
  ManualStageRetry: "ManualStageRetry",
} as const;
export type LatestRetryTrigger = (typeof LatestRetryTrigger)[keyof typeof LatestRetryTrigger] | (string & {});

export const latestRetryTriggerSchema: EnumSchema<LatestRetryTrigger> =
  s.enumOf<LatestRetryTrigger>(LatestRetryTrigger);
