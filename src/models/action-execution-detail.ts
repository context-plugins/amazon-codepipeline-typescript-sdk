import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionExecutionInputSchema, type ActionExecutionInput } from "./action-execution-input.js";
import { actionExecutionOutputSchema, type ActionExecutionOutput } from "./action-execution-output.js";
import {
  statusActionExecutionDetailSchema,
  type StatusActionExecutionDetail,
} from "./status-action-execution-detail.js";

export type ActionExecutionDetail = {
  /** The pipeline execution ID for the action execution. */
  pipelineExecutionId?: string;
  /** The action execution ID. */
  actionExecutionId?: string;
  /** The version of the pipeline where the action was run. */
  pipelineVersion?: number;
  /** The name of the stage that contains the action. */
  stageName?: string;
  /** The name of the action. */
  actionName?: string;
  /** The start time of the action execution. */
  startTime?: Date;
  /** The last update time of the action execution. */
  lastUpdateTime?: Date;
  /** The ARN of the user who changed the pipeline execution details. */
  updatedBy?: string;
  /**
   * The status of the action execution. Status categories are InProgress, Succeeded, and Failed.
   */
  status?: StatusActionExecutionDetail;
  input?: ActionExecutionInput;
  output?: ActionExecutionOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExecutionDetailSchema: Schema<ActionExecutionDetail> = s.object<ActionExecutionDetail>(
  {
    pipelineExecutionId: s.optional(s.string()),
    actionExecutionId: s.optional(s.string()),
    pipelineVersion: s.optional(s.int()),
    stageName: s.optional(s.string()),
    actionName: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    lastUpdateTime: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusActionExecutionDetailSchema)),
    input: s.optional(s.lazy(() => actionExecutionInputSchema)),
    output: s.optional(s.lazy(() => actionExecutionOutputSchema)),
  },
  { additionalProperties: s.json() },
);
