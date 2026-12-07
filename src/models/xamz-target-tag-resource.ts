import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTagResource = {
  CodePipeline20150709TagResource: "CodePipeline_20150709.TagResource",
} as const;
export type XAmzTargetTagResource =
  | (typeof XAmzTargetTagResource)[keyof typeof XAmzTargetTagResource]
  | (string & {});

export const xAmzTargetTagResourceSchema: EnumSchema<XAmzTargetTagResource> =
  s.enumOf<XAmzTargetTagResource>(XAmzTargetTagResource);
