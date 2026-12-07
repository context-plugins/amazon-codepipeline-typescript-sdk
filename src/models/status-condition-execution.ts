import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the run for a condition. */
export const StatusConditionExecution = {
  InProgress: "InProgress",
  Failed: "Failed",
  Errored: "Errored",
  Succeeded: "Succeeded",
  Cancelled: "Cancelled",
  Abandoned: "Abandoned",
  Overridden: "Overridden",
} as const;
export type StatusConditionExecution =
  | (typeof StatusConditionExecution)[keyof typeof StatusConditionExecution]
  | (string & {});

export const statusConditionExecutionSchema: EnumSchema<StatusConditionExecution> =
  s.enumOf<StatusConditionExecution>(StatusConditionExecution);
