import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of pipeline execution for the stage, such as a rollback pipeline execution. */
export const TypeStageExecution = {
  Standard: "STANDARD",
  Rollback: "ROLLBACK",
} as const;
export type TypeStageExecution = (typeof TypeStageExecution)[keyof typeof TypeStageExecution] | (string & {});

export const typeStageExecutionSchema: EnumSchema<TypeStageExecution> =
  s.enumOf<TypeStageExecution>(TypeStageExecution);
