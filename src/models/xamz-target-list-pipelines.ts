import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPipelines = {
  CodePipeline20150709ListPipelines: "CodePipeline_20150709.ListPipelines",
} as const;
export type XAmzTargetListPipelines =
  | (typeof XAmzTargetListPipelines)[keyof typeof XAmzTargetListPipelines]
  | (string & {});

export const xAmzTargetListPipelinesSchema: EnumSchema<XAmzTargetListPipelines> =
  s.enumOf<XAmzTargetListPipelines>(XAmzTargetListPipelines);
