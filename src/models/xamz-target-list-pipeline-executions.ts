import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPipelineExecutions = {
  CodePipeline20150709ListPipelineExecutions: "CodePipeline_20150709.ListPipelineExecutions",
} as const;
export type XAmzTargetListPipelineExecutions =
  | (typeof XAmzTargetListPipelineExecutions)[keyof typeof XAmzTargetListPipelineExecutions]
  | (string & {});

export const xAmzTargetListPipelineExecutionsSchema: EnumSchema<XAmzTargetListPipelineExecutions> =
  s.enumOf<XAmzTargetListPipelineExecutions>(XAmzTargetListPipelineExecutions);
