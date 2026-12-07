import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Supported options are GITHUB_HMAC, IP, and UNAUTHENTICATED. When creating CodePipeline webhooks,
 * do not use your own credentials or reuse the same secret token across multiple webhooks. For
 * optimal security, generate a unique secret token for each webhook you create. The secret token is
 * an arbitrary string that you provide, which GitHub uses to compute and sign the webhook payloads
 * sent to CodePipeline, for protecting the integrity and authenticity of the webhook payloads.
 * Using your own credentials or reusing the same token across multiple webhooks can lead to
 * security vulnerabilities. If a s
 */
export const Authentication = {
  GithubHmac: "GITHUB_HMAC",
  Ip: "IP",
  Unauthenticated: "UNAUTHENTICATED",
} as const;
export type Authentication = (typeof Authentication)[keyof typeof Authentication] | (string & {});

export const authenticationSchema: EnumSchema<Authentication> = s.enumOf<Authentication>(Authentication);
