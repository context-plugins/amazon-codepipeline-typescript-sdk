import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterWebhookWithThirdPartyInput = {
  /** The name of the webhook you want to deregister. */
  webhookName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterWebhookWithThirdPartyInputSchema: Schema<DeregisterWebhookWithThirdPartyInput> =
  s.object<DeregisterWebhookWithThirdPartyInput>(
    {
      webhookName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
