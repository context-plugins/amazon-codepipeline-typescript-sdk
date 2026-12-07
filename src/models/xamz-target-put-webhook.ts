import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutWebhook = {
  CodePipeline20150709PutWebhook: "CodePipeline_20150709.PutWebhook",
} as const;
export type XAmzTargetPutWebhook =
  | (typeof XAmzTargetPutWebhook)[keyof typeof XAmzTargetPutWebhook]
  | (string & {});

export const xAmzTargetPutWebhookSchema: EnumSchema<XAmzTargetPutWebhook> =
  s.enumOf<XAmzTargetPutWebhook>(XAmzTargetPutWebhook);
