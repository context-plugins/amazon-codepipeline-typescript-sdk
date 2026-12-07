import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusConditionExecutionSchema,
  type StatusConditionExecution,
} from "./status-condition-execution.js";

export type ConditionExecution = {
  /** The status of the run for a condition. */
  status?: StatusConditionExecution;
  /** The summary of information about a run for a condition. */
  summary?: string;
  /** The last status change of the condition. */
  lastStatusChange?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionExecutionSchema: Schema<ConditionExecution> = s.object<ConditionExecution>(
  {
    status: s.optional(s.lazy(() => statusConditionExecutionSchema)),
    summary: s.optional(s.string()),
    lastStatusChange: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
