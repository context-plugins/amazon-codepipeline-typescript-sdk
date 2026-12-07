import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { latestRetryTriggerSchema, type LatestRetryTrigger } from "./latest-retry-trigger.js";

export type RetryStageMetadata = {
  /**
   * The number of attempts for a specific stage with automatic retry on stage failure. One attempt
   * is allowed for automatic stage retry on failure.
   */
  autoStageRetryAttempt?: number;
  /**
   * The number of attempts for a specific stage where manual retries have been made upon stage
   * failure.
   */
  manualStageRetryAttempt?: number;
  /**
   * The latest trigger for a specific stage where manual or automatic retries have been made upon
   * stage failure.
   */
  latestRetryTrigger?: LatestRetryTrigger;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryStageMetadataSchema: Schema<RetryStageMetadata> = s.object<RetryStageMetadata>(
  {
    autoStageRetryAttempt: s.optional(s.int()),
    manualStageRetryAttempt: s.optional(s.int()),
    latestRetryTrigger: s.optional(s.lazy(() => latestRetryTriggerSchema)),
  },
  { additionalProperties: s.json() },
);
