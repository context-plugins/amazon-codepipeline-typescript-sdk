import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ArtifactDetails = {
  /** The minimum number of artifacts allowed for the action type. */
  minimumCount: number;
  /** The maximum number of artifacts allowed for the action type. */
  maximumCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const artifactDetailsSchema: Schema<ArtifactDetails> = s.object<ArtifactDetails>(
  {
    minimumCount: s.int(),
    maximumCount: s.int(),
  },
  { additionalProperties: s.json() },
);
