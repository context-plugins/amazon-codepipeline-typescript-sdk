import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { artifactLocationSchema, type ArtifactLocation } from "./artifact-location.js";

export type Artifact = {
  /** The artifact's name. */
  name?: string;
  /**
   * The artifact's revision ID. Depending on the type of object, this could be a commit ID (GitHub)
   * or a revision ID (Amazon S3).
   */
  revision?: string;
  location?: ArtifactLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const artifactSchema: Schema<Artifact> = s.object<Artifact>(
  {
    name: s.optional(s.string()),
    revision: s.optional(s.string()),
    location: s.optional(s.lazy(() => artifactLocationSchema)),
  },
  { additionalProperties: s.json() },
);
