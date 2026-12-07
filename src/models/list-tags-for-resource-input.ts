import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceInput = {
  /** The Amazon Resource Name (ARN) of the resource to get tags for. */
  resourceArn: string;
  /**
   * The token that was returned from the previous API call, which would be used to return the next
   * page of the list. The ListTagsforResource call lists all available tags in one call and does
   * not use pagination.
   */
  nextToken?: string;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceInputSchema: Schema<ListTagsForResourceInput> =
  s.object<ListTagsForResourceInput>(
    {
      resourceArn: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
