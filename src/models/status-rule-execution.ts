import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the run of the rule, such as FAILED. */
export const StatusRuleExecution = {
  InProgress: "InProgress",
  Abandoned: "Abandoned",
  Succeeded: "Succeeded",
  Failed: "Failed",
} as const;
export type StatusRuleExecution =
  | (typeof StatusRuleExecution)[keyof typeof StatusRuleExecution]
  | (string & {});

export const statusRuleExecutionSchema: EnumSchema<StatusRuleExecution> =
  s.enumOf<StatusRuleExecution>(StatusRuleExecution);
