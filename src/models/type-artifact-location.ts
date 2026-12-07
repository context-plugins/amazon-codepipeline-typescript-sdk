import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of artifact in the location. */
export const TypeArtifactLocation = {
  S3: "S3",
} as const;
export type TypeArtifactLocation =
  | (typeof TypeArtifactLocation)[keyof typeof TypeArtifactLocation]
  | (string & {});

export const typeArtifactLocationSchema: EnumSchema<TypeArtifactLocation> =
  s.enumOf<TypeArtifactLocation>(TypeArtifactLocation);
