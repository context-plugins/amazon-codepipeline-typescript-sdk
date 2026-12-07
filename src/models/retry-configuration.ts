import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retryModeSchema, type RetryMode } from "./retry-mode.js";

export type RetryConfiguration = {
  /**
   * The method that you want to configure for automatic stage retry on stage failure. You can
   * specify to retry only failed action in the stage or all actions in the stage.
   */
  retryMode?: RetryMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryConfigurationSchema: Schema<RetryConfiguration> = s.object<RetryConfiguration>(
  {
    retryMode: s.optional(s.lazy(() => retryModeSchema)),
  },
  { additionalProperties: s.json() },
);
