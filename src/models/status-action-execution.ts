import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the action, or for a completed action, the last status of the action. */
export const StatusActionExecution = {
  InProgress: "InProgress",
  Abandoned: "Abandoned",
  Succeeded: "Succeeded",
  Failed: "Failed",
} as const;
export type StatusActionExecution =
  | (typeof StatusActionExecution)[keyof typeof StatusActionExecution]
  | (string & {});

export const statusActionExecutionSchema: EnumSchema<StatusActionExecution> =
  s.enumOf<StatusActionExecution>(StatusActionExecution);
