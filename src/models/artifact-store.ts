import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionKeySchema, type EncryptionKey } from "./encryption-key.js";

export type ArtifactStore = {
  /** The type of the artifact store, such as S3. @default "S3" */
  type?: "S3";
  /**
   * The S3 bucket used for storing the artifacts for a pipeline. You can specify the name of an S3
   * bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created
   * for you based on the name of the pipeline. You can use any S3 bucket in the same Amazon Web
   * Services Region as the pipeline to store your pipeline artifacts.
   */
  location: string;
  encryptionKey?: EncryptionKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const artifactStoreSchema: Schema<ArtifactStore> = s.object<ArtifactStore>(
  {
    type: s.defaulted(s.literal("S3"), "S3"),
    location: s.string(),
    encryptionKey: s.optional(s.lazy(() => encryptionKeySchema)),
  },
  { additionalProperties: s.json() },
);
