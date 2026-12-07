import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ArtifactLocationSchema, type S3ArtifactLocation } from "./s3-artifact-location.js";
import { typeArtifactLocationSchema, type TypeArtifactLocation } from "./type-artifact-location.js";

export type ArtifactLocation = {
  /** The type of artifact in the location. */
  type?: TypeArtifactLocation;
  s3Location?: S3ArtifactLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const artifactLocationSchema: Schema<ArtifactLocation> = s.object<ArtifactLocation>(
  {
    type: s.optional(s.lazy(() => typeArtifactLocationSchema)),
    s3Location: s.optional(s.lazy(() => s3ArtifactLocationSchema)),
  },
  { additionalProperties: s.json() },
);
