import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The specified result for when the failure conditions are met, such as rolling back the stage. */
export const ResultFailureConditions = {
  Rollback: "ROLLBACK",
  Fail: "FAIL",
  Retry: "RETRY",
  Skip: "SKIP",
} as const;
export type ResultFailureConditions =
  | (typeof ResultFailureConditions)[keyof typeof ResultFailureConditions]
  | (string & {});

export const resultFailureConditionsSchema: EnumSchema<ResultFailureConditions> =
  s.enumOf<ResultFailureConditions>(ResultFailureConditions);
