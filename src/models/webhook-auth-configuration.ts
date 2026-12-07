import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookAuthConfiguration = {
  /**
   * The property used to configure acceptance of webhooks in an IP address range. For IP, only the
   * AllowedIPRange property must be set. This property must be set to a valid CIDR range.
   */
  allowedIpRange?: string;
  /**
   * The property used to configure GitHub authentication. For GITHUB_HMAC, only the SecretToken
   * property must be set. When creating CodePipeline webhooks, do not use your own credentials or
   * reuse the same secret token across multiple webhooks. For optimal security, generate a unique
   * secret token for each webhook you create. The secret token is an arbitrary string that you
   * provide, which GitHub uses to compute and sign the webhook payloads sent to CodePipeline, for
   * protecting the integrity and authenticity of the webhook payloads. Using your own credentials
   * or reusing the same token across multiple
   */
  secretToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookAuthConfigurationSchema: Schema<WebhookAuthConfiguration> =
  s.object<WebhookAuthConfiguration>(
    {
      allowedIpRange: s.optional(s.string()),
      secretToken: s.optional(s.string()),
      _keysMap: {
        allowedIpRange: "AllowedIPRange",
        secretToken: "SecretToken",
      },
    },
    { additionalProperties: s.json() },
  );
