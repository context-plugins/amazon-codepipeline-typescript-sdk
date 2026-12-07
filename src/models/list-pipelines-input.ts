import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPipelinesInput = {
  /**
   * An identifier that was returned from the previous list pipelines call. It can be used to return
   * the next set of pipelines in the list.
   */
  nextToken?: string;
  /**
   * The maximum number of pipelines to return in a single call. To retrieve the remaining
   * pipelines, make another call with the returned nextToken value. The minimum value you can
   * specify is 1. The maximum accepted value is 1000.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelinesInputSchema: Schema<ListPipelinesInput> = s.object<ListPipelinesInput>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
