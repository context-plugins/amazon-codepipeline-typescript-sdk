import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";

export type ActionExecutionResult = {
  /** The action provider's external ID for the action execution. */
  externalExecutionId?: string;
  /** The action provider's summary for the action execution. */
  externalExecutionSummary?: string;
  /**
   * The deepest external link to the external resource (for example, a repository URL or deployment
   * endpoint) that is used when running the action.
   */
  externalExecutionUrl?: string;
  errorDetails?: ErrorDetails;
  /** The Amazon Resource Name (ARN) of the log stream for the action compute. */
  logStreamArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExecutionResultSchema: Schema<ActionExecutionResult> = s.object<ActionExecutionResult>(
  {
    externalExecutionId: s.optional(s.string()),
    externalExecutionSummary: s.optional(s.string()),
    externalExecutionUrl: s.optional(s.string()),
    errorDetails: s.optional(s.lazy(() => errorDetailsSchema)),
    logStreamArn: s.optional(s.string()),
    _keysMap: {
      logStreamArn: "logStreamARN",
    },
  },
  { additionalProperties: s.json() },
);
