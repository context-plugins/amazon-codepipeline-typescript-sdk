import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListActionTypes = {
  CodePipeline20150709ListActionTypes: "CodePipeline_20150709.ListActionTypes",
} as const;
export type XAmzTargetListActionTypes =
  | (typeof XAmzTargetListActionTypes)[keyof typeof XAmzTargetListActionTypes]
  | (string & {});

export const xAmzTargetListActionTypesSchema: EnumSchema<XAmzTargetListActionTypes> =
  s.enumOf<XAmzTargetListActionTypes>(XAmzTargetListActionTypes);
