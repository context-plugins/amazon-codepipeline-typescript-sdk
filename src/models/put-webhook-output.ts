import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listWebhookItemSchema, type ListWebhookItem } from "./list-webhook-item.js";

export type PutWebhookOutput = {
  webhook?: ListWebhookItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putWebhookOutputSchema: Schema<PutWebhookOutput> = s.object<PutWebhookOutput>(
  {
    webhook: s.optional(s.lazy(() => listWebhookItemSchema)),
  },
  { additionalProperties: s.json() },
);
