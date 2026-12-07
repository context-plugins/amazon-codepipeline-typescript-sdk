import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRuleTypes = {
  CodePipeline20150709ListRuleTypes: "CodePipeline_20150709.ListRuleTypes",
} as const;
export type XAmzTargetListRuleTypes =
  | (typeof XAmzTargetListRuleTypes)[keyof typeof XAmzTargetListRuleTypes]
  | (string & {});

export const xAmzTargetListRuleTypesSchema: EnumSchema<XAmzTargetListRuleTypes> =
  s.enumOf<XAmzTargetListRuleTypes>(XAmzTargetListRuleTypes);
