import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagResourceInput = {
  /** The Amazon Resource Name (ARN) of the resource you want to add tags to. */
  resourceArn: string;
  /** The tags you want to modify or add to the resource. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceInputSchema: Schema<TagResourceInput> = s.object<TagResourceInput>(
  {
    resourceArn: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
  },
  { additionalProperties: s.json() },
);
