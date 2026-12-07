import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listWebhookItemSchema, type ListWebhookItem } from "./list-webhook-item.js";

export type ListWebhooksOutput = {
  /** The JSON detail returned for each webhook in the list output for the ListWebhooks call. */
  webhooks?: ListWebhookItem[];
  /**
   * If the amount of returned information is significantly large, an identifier is also returned
   * and can be used in a subsequent ListWebhooks call to return the next set of webhooks in the
   * list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWebhooksOutputSchema: Schema<ListWebhooksOutput> = s.object<ListWebhooksOutput>(
  {
    webhooks: s.optional(s.array(s.lazy(() => listWebhookItemSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
