import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of source revision, based on the source provider. For example, the revision type for the
 * CodeCommit action provider is the commit ID.
 */
export const RevisionType = {
  CommitId: "COMMIT_ID",
  ImageDigest: "IMAGE_DIGEST",
  S3ObjectVersionId: "S3_OBJECT_VERSION_ID",
  S3ObjectKey: "S3_OBJECT_KEY",
} as const;
export type RevisionType = (typeof RevisionType)[keyof typeof RevisionType] | (string & {});

export const revisionTypeSchema: EnumSchema<RevisionType> = s.enumOf<RevisionType>(RevisionType);
