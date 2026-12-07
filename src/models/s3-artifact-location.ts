import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3ArtifactLocation = {
  /** The name of the S3 bucket. */
  bucketName: string;
  /** The key of the object in the S3 bucket, which uniquely identifies the object in the bucket. */
  objectKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ArtifactLocationSchema: Schema<S3ArtifactLocation> = s.object<S3ArtifactLocation>(
  {
    bucketName: s.string(),
    objectKey: s.string(),
  },
  { additionalProperties: s.json() },
);
