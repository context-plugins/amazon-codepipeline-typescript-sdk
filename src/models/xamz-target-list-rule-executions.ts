import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRuleExecutions = {
  CodePipeline20150709ListRuleExecutions: "CodePipeline_20150709.ListRuleExecutions",
} as const;
export type XAmzTargetListRuleExecutions =
  | (typeof XAmzTargetListRuleExecutions)[keyof typeof XAmzTargetListRuleExecutions]
  | (string & {});

export const xAmzTargetListRuleExecutionsSchema: EnumSchema<XAmzTargetListRuleExecutions> =
  s.enumOf<XAmzTargetListRuleExecutions>(XAmzTargetListRuleExecutions);
