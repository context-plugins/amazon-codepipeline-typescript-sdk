import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the rule execution. Status categories are InProgress, Succeeded, and Failed. */
export const StatusRuleExecutionDetail = {
  InProgress: "InProgress",
  Abandoned: "Abandoned",
  Succeeded: "Succeeded",
  Failed: "Failed",
} as const;
export type StatusRuleExecutionDetail =
  | (typeof StatusRuleExecutionDetail)[keyof typeof StatusRuleExecutionDetail]
  | (string & {});

export const statusRuleExecutionDetailSchema: EnumSchema<StatusRuleExecutionDetail> =
  s.enumOf<StatusRuleExecutionDetail>(StatusRuleExecutionDetail);
