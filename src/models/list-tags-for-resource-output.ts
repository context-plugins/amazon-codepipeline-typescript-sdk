import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ListTagsForResourceOutput = {
  /** The tags for the resource. */
  tags?: Tag[];
  /**
   * If the amount of returned information is significantly large, an identifier is also returned
   * and can be used in a subsequent API call to return the next page of the list. The
   * ListTagsforResource call lists all available tags in one call and does not use pagination.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceOutputSchema: Schema<ListTagsForResourceOutput> =
  s.object<ListTagsForResourceOutput>(
    {
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
