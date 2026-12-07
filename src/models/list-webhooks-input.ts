import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListWebhooksInput = {
  /**
   * The token that was returned from the previous ListWebhooks call, which can be used to return
   * the next set of webhooks in the list.
   */
  nextToken?: string;
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWebhooksInputSchema: Schema<ListWebhooksInput> = s.object<ListWebhooksInput>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
