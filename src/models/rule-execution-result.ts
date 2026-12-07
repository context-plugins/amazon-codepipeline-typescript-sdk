import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";

export type RuleExecutionResult = {
  /** The external ID for the rule execution. */
  externalExecutionId?: string;
  /** The external provider summary for the rule execution. */
  externalExecutionSummary?: string;
  /**
   * The deepest external link to the external resource (for example, a repository URL or deployment
   * endpoint) that is used when running the rule.
   */
  externalExecutionUrl?: string;
  errorDetails?: ErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleExecutionResultSchema: Schema<RuleExecutionResult> = s.object<RuleExecutionResult>(
  {
    externalExecutionId: s.optional(s.string()),
    externalExecutionSummary: s.optional(s.string()),
    externalExecutionUrl: s.optional(s.string()),
    errorDetails: s.optional(s.lazy(() => errorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
