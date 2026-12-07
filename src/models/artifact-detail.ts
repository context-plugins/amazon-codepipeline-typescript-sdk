import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type ArtifactDetail = {
  /** The artifact object name for the action execution. */
  name?: string;
  s3Location?: S3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const artifactDetailSchema: Schema<ArtifactDetail> = s.object<ArtifactDetail>(
  {
    name: s.optional(s.string()),
    s3Location: s.optional(s.lazy(() => s3LocationSchema)),
    _keysMap: {
      s3Location: "s3location",
    },
  },
  { additionalProperties: s.json() },
);
