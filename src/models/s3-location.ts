import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Location = {
  /** The Amazon S3 artifact bucket for an action's artifacts. */
  bucket?: string;
  /** The artifact name. */
  key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LocationSchema: Schema<S3Location> = s.object<S3Location>(
  {
    bucket: s.optional(s.string()),
    key: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
