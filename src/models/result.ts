import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to be done when the condition is met. For example, rolling back an execution for a
 * failure condition.
 */
export const Result = {
  Rollback: "ROLLBACK",
  Fail: "FAIL",
  Retry: "RETRY",
  Skip: "SKIP",
} as const;
export type Result = (typeof Result)[keyof typeof Result] | (string & {});

export const resultSchema: EnumSchema<Result> = s.enumOf<Result>(Result);
