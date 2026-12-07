import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRollbackStage = {
  CodePipeline20150709RollbackStage: "CodePipeline_20150709.RollbackStage",
} as const;
export type XAmzTargetRollbackStage =
  | (typeof XAmzTargetRollbackStage)[keyof typeof XAmzTargetRollbackStage]
  | (string & {});

export const xAmzTargetRollbackStageSchema: EnumSchema<XAmzTargetRollbackStage> =
  s.enumOf<XAmzTargetRollbackStage>(XAmzTargetRollbackStage);
