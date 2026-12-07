import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeregisterWebhookWithThirdParty = {
  CodePipeline20150709DeregisterWebhookWithThirdParty:
    "CodePipeline_20150709.DeregisterWebhookWithThirdParty",
} as const;
export type XAmzTargetDeregisterWebhookWithThirdParty =
  | (typeof XAmzTargetDeregisterWebhookWithThirdParty)[keyof typeof XAmzTargetDeregisterWebhookWithThirdParty]
  | (string & {});

export const xAmzTargetDeregisterWebhookWithThirdPartySchema: EnumSchema<XAmzTargetDeregisterWebhookWithThirdParty> =
  s.enumOf<XAmzTargetDeregisterWebhookWithThirdParty>(XAmzTargetDeregisterWebhookWithThirdParty);
