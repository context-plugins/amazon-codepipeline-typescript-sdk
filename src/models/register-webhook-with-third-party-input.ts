import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterWebhookWithThirdPartyInput = {
  /**
   * The name of an existing webhook created with PutWebhook to register with a supported third
   * party.
   */
  webhookName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerWebhookWithThirdPartyInputSchema: Schema<RegisterWebhookWithThirdPartyInput> =
  s.object<RegisterWebhookWithThirdPartyInput>(
    {
      webhookName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
