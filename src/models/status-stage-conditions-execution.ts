import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a run of a condition for a stage. */
export const StatusStageConditionsExecution = {
  InProgress: "InProgress",
  Failed: "Failed",
  Errored: "Errored",
  Succeeded: "Succeeded",
  Cancelled: "Cancelled",
  Abandoned: "Abandoned",
  Overridden: "Overridden",
} as const;
export type StatusStageConditionsExecution =
  | (typeof StatusStageConditionsExecution)[keyof typeof StatusStageConditionsExecution]
  | (string & {});

export const statusStageConditionsExecutionSchema: EnumSchema<StatusStageConditionsExecution> =
  s.enumOf<StatusStageConditionsExecution>(StatusStageConditionsExecution);
