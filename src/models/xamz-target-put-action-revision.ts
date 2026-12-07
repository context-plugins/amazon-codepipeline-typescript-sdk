import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutActionRevision = {
  CodePipeline20150709PutActionRevision: "CodePipeline_20150709.PutActionRevision",
} as const;
export type XAmzTargetPutActionRevision =
  | (typeof XAmzTargetPutActionRevision)[keyof typeof XAmzTargetPutActionRevision]
  | (string & {});

export const xAmzTargetPutActionRevisionSchema: EnumSchema<XAmzTargetPutActionRevision> =
  s.enumOf<XAmzTargetPutActionRevision>(XAmzTargetPutActionRevision);
