import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { statusActionExecutionSchema, type StatusActionExecution } from "./status-action-execution.js";

export type ActionExecution = {
  /**
   * ID of the workflow action execution in the current stage. Use the GetPipelineState action to
   * retrieve the current action execution details of the current stage. For older executions, this
   * field might be empty. The action execution ID is available for executions run on or after March
   * 2020.
   */
  actionExecutionId?: string;
  /** The status of the action, or for a completed action, the last status of the action. */
  status?: StatusActionExecution;
  /** A summary of the run of the action. */
  summary?: string;
  /** The last status change of the action. */
  lastStatusChange?: Date;
  /**
   * The system-generated token used to identify a unique approval request. The token for each open
   * approval request can be obtained using the GetPipelineState command. It is used to validate
   * that the approval request corresponding to this token is still valid.
   */
  token?: string;
  /** The ARN of the user who last changed the pipeline. */
  lastUpdatedBy?: string;
  /** The external ID of the run of the action. */
  externalExecutionId?: string;
  /**
   * The URL of a resource external to Amazon Web Services that is used when running the action (for
   * example, an external repository URL).
   */
  externalExecutionUrl?: string;
  /** A percentage of completeness of the action as it runs. */
  percentComplete?: number;
  errorDetails?: ErrorDetails;
  /** The Amazon Resource Name (ARN) of the log stream for the action compute. */
  logStreamArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExecutionSchema: Schema<ActionExecution> = s.object<ActionExecution>(
  {
    actionExecutionId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusActionExecutionSchema)),
    summary: s.optional(s.string()),
    lastStatusChange: s.optional(s.dateTime()),
    token: s.optional(s.string()),
    lastUpdatedBy: s.optional(s.string()),
    externalExecutionId: s.optional(s.string()),
    externalExecutionUrl: s.optional(s.string()),
    percentComplete: s.optional(s.int()),
    errorDetails: s.optional(s.lazy(() => errorDetailsSchema)),
    logStreamArn: s.optional(s.string()),
    _keysMap: {
      logStreamArn: "logStreamARN",
    },
  },
  { additionalProperties: s.json() },
);
