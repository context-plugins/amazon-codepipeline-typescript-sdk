import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListActionExecutions = {
  CodePipeline20150709ListActionExecutions: "CodePipeline_20150709.ListActionExecutions",
} as const;
export type XAmzTargetListActionExecutions =
  | (typeof XAmzTargetListActionExecutions)[keyof typeof XAmzTargetListActionExecutions]
  | (string & {});

export const xAmzTargetListActionExecutionsSchema: EnumSchema<XAmzTargetListActionExecutions> =
  s.enumOf<XAmzTargetListActionExecutions>(XAmzTargetListActionExecutions);
