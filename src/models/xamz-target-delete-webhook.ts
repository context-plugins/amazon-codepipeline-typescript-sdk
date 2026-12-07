import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteWebhook = {
  CodePipeline20150709DeleteWebhook: "CodePipeline_20150709.DeleteWebhook",
} as const;
export type XAmzTargetDeleteWebhook =
  | (typeof XAmzTargetDeleteWebhook)[keyof typeof XAmzTargetDeleteWebhook]
  | (string & {});

export const xAmzTargetDeleteWebhookSchema: EnumSchema<XAmzTargetDeleteWebhook> =
  s.enumOf<XAmzTargetDeleteWebhook>(XAmzTargetDeleteWebhook);
