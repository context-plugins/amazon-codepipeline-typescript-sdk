import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationSchema, type Authentication } from "./authentication.js";
import {
  webhookAuthConfigurationSchema,
  type WebhookAuthConfiguration,
} from "./webhook-auth-configuration.js";
import { webhookFilterRuleSchema, type WebhookFilterRule } from "./webhook-filter-rule.js";

export type WebhookDefinition = {
  /** The name of the webhook. */
  name: string;
  /** The name of the pipeline you want to connect to the webhook. */
  targetPipeline: string;
  /**
   * The name of the action in a pipeline you want to connect to the webhook. The action must be
   * from the source (first) stage of the pipeline.
   */
  targetAction: string;
  /**
   * A list of rules applied to the body/payload sent in the POST request to a webhook URL. All
   * defined rules must pass for the request to be accepted and the pipeline started.
   */
  filters: WebhookFilterRule[];
  /**
   * Supported options are GITHUB_HMAC, IP, and UNAUTHENTICATED. When creating CodePipeline
   * webhooks, do not use your own credentials or reuse the same secret token across multiple
   * webhooks. For optimal security, generate a unique secret token for each webhook you create. The
   * secret token is an arbitrary string that you provide, which GitHub uses to compute and sign the
   * webhook payloads sent to CodePipeline, for protecting the integrity and authenticity of the
   * webhook payloads. Using your own credentials or reusing the same token across multiple webhooks
   * can lead to security vulnerabilities. If a s
   */
  authentication: Authentication;
  authenticationConfiguration: WebhookAuthConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookDefinitionSchema: Schema<WebhookDefinition> = s.object<WebhookDefinition>(
  {
    name: s.string(),
    targetPipeline: s.string(),
    targetAction: s.string(),
    filters: s.array(s.lazy(() => webhookFilterRuleSchema)),
    authentication: authenticationSchema,
    authenticationConfiguration: webhookAuthConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
