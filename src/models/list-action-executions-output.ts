import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionExecutionDetailSchema, type ActionExecutionDetail } from "./action-execution-detail.js";

export type ListActionExecutionsOutput = {
  /** The details for a list of recent executions, such as action execution ID. */
  actionExecutionDetails?: ActionExecutionDetail[];
  /**
   * If the amount of returned information is significantly large, an identifier is also returned
   * and can be used in a subsequent ListActionExecutions call to return the next set of action
   * executions in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listActionExecutionsOutputSchema: Schema<ListActionExecutionsOutput> =
  s.object<ListActionExecutionsOutput>(
    {
      actionExecutionDetails: s.optional(s.array(s.lazy(() => actionExecutionDetailSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
