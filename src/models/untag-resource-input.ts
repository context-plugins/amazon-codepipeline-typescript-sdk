import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceInput = {
  /** The Amazon Resource Name (ARN) of the resource to remove tags from. */
  resourceArn: string;
  /** The list of keys for the tags to be removed from the resource. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceInputSchema: Schema<UntagResourceInput> = s.object<UntagResourceInput>(
  {
    resourceArn: s.string(),
    tagKeys: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
