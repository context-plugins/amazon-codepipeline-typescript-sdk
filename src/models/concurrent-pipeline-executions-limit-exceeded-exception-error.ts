import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConcurrentPipelineExecutionsLimitExceededExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const concurrentPipelineExecutionsLimitExceededExceptionErrorSchema: Schema<ConcurrentPipelineExecutionsLimitExceededExceptionError> =
  s.object<ConcurrentPipelineExecutionsLimitExceededExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
