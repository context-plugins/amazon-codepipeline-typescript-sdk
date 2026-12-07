import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import { webhookDefinitionSchema, type WebhookDefinition } from "./webhook-definition.js";

export type PutWebhookInput = {
  webhook: WebhookDefinition;
  /** The tags for the webhook. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putWebhookInputSchema: Schema<PutWebhookInput> = s.object<PutWebhookInput>(
  {
    webhook: webhookDefinitionSchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
