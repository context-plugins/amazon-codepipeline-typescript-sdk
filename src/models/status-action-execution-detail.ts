import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the action execution. Status categories are InProgress, Succeeded, and Failed. */
export const StatusActionExecutionDetail = {
  InProgress: "InProgress",
  Abandoned: "Abandoned",
  Succeeded: "Succeeded",
  Failed: "Failed",
} as const;
export type StatusActionExecutionDetail =
  | (typeof StatusActionExecutionDetail)[keyof typeof StatusActionExecutionDetail]
  | (string & {});

export const statusActionExecutionDetailSchema: EnumSchema<StatusActionExecutionDetail> =
  s.enumOf<StatusActionExecutionDetail>(StatusActionExecutionDetail);
