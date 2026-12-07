import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterWebhookWithThirdParty = {
  CodePipeline20150709RegisterWebhookWithThirdParty: "CodePipeline_20150709.RegisterWebhookWithThirdParty",
} as const;
export type XAmzTargetRegisterWebhookWithThirdParty =
  | (typeof XAmzTargetRegisterWebhookWithThirdParty)[keyof typeof XAmzTargetRegisterWebhookWithThirdParty]
  | (string & {});

export const xAmzTargetRegisterWebhookWithThirdPartySchema: EnumSchema<XAmzTargetRegisterWebhookWithThirdParty> =
  s.enumOf<XAmzTargetRegisterWebhookWithThirdParty>(XAmzTargetRegisterWebhookWithThirdParty);
