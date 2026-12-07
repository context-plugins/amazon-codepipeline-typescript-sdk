import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the pipeline execution. */
export const ExecutionType = {
  Standard: "STANDARD",
  Rollback: "ROLLBACK",
} as const;
export type ExecutionType = (typeof ExecutionType)[keyof typeof ExecutionType] | (string & {});

export const executionTypeSchema: EnumSchema<ExecutionType> = s.enumOf<ExecutionType>(ExecutionType);
