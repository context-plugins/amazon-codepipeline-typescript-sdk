import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The integration model used to create and update the action type, Lambda or JobWorker. */
export const TypeActionTypeExecutor = {
  JobWorker: "JobWorker",
  Lambda: "Lambda",
} as const;
export type TypeActionTypeExecutor =
  | (typeof TypeActionTypeExecutor)[keyof typeof TypeActionTypeExecutor]
  | (string & {});

export const typeActionTypeExecutorSchema: EnumSchema<TypeActionTypeExecutor> =
  s.enumOf<TypeActionTypeExecutor>(TypeActionTypeExecutor);
