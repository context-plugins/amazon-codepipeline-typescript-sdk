import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of condition to override for the stage, such as entry conditions, failure conditions, or
 * success conditions.
 */
export const ConditionType = {
  BeforeEntry: "BEFORE_ENTRY",
  OnSuccess: "ON_SUCCESS",
} as const;
export type ConditionType = (typeof ConditionType)[keyof typeof ConditionType] | (string & {});

export const conditionTypeSchema: EnumSchema<ConditionType> = s.enumOf<ConditionType>(ConditionType);
