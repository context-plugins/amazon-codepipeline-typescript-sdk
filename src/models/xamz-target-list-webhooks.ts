import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListWebhooks = {
  CodePipeline20150709ListWebhooks: "CodePipeline_20150709.ListWebhooks",
} as const;
export type XAmzTargetListWebhooks =
  | (typeof XAmzTargetListWebhooks)[keyof typeof XAmzTargetListWebhooks]
  | (string & {});

export const xAmzTargetListWebhooksSchema: EnumSchema<XAmzTargetListWebhooks> =
  s.enumOf<XAmzTargetListWebhooks>(XAmzTargetListWebhooks);
