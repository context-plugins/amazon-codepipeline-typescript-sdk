import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { statusRuleExecutionSchema, type StatusRuleExecution } from "./status-rule-execution.js";

export type RuleExecution = {
  /** The execution ID for the run of the rule. */
  ruleExecutionId?: string;
  /** The status of the run of the rule, such as FAILED. */
  status?: StatusRuleExecution;
  /** A summary of the run of the rule. */
  summary?: string;
  /** The last status change of the rule. */
  lastStatusChange?: Date;
  /** The system-generated token used to identify a unique request. */
  token?: string;
  /** The ARN of the user who last changed the rule. */
  lastUpdatedBy?: string;
  /** The external ID of the run of the rule. */
  externalExecutionId?: string;
  /**
   * The URL of a resource external to Amazon Web Services that is used when running the rule (for
   * example, an external repository URL).
   */
  externalExecutionUrl?: string;
  errorDetails?: ErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleExecutionSchema: Schema<RuleExecution> = s.object<RuleExecution>(
  {
    ruleExecutionId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusRuleExecutionSchema)),
    summary: s.optional(s.string()),
    lastStatusChange: s.optional(s.dateTime()),
    token: s.optional(s.string()),
    lastUpdatedBy: s.optional(s.string()),
    externalExecutionId: s.optional(s.string()),
    externalExecutionUrl: s.optional(s.string()),
    errorDetails: s.optional(s.lazy(() => errorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
