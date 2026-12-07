import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ArtifactRevision = {
  /**
   * The name of an artifact. This name might be system-generated, such as "MyApp", or defined by
   * the user when an action is created.
   */
  name?: string;
  /** The revision ID of the artifact. */
  revisionId?: string;
  /**
   * An additional identifier for a revision, such as a commit date or, for artifacts stored in
   * Amazon S3 buckets, the ETag value.
   */
  revisionChangeIdentifier?: string;
  /**
   * Summary information about the most recent revision of the artifact. For GitHub and CodeCommit
   * repositories, the commit message. For Amazon S3 buckets or actions, the user-provided content
   * of a codepipeline-artifact-revision-summary key specified in the object metadata.
   */
  revisionSummary?: string;
  /**
   * The date and time when the most recent revision of the artifact was created, in timestamp
   * format.
   */
  created?: Date;
  /**
   * The commit ID for the artifact revision. For artifacts stored in GitHub or CodeCommit
   * repositories, the commit ID is linked to a commit details page.
   */
  revisionUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const artifactRevisionSchema: Schema<ArtifactRevision> = s.object<ArtifactRevision>(
  {
    name: s.optional(s.string()),
    revisionId: s.optional(s.string()),
    revisionChangeIdentifier: s.optional(s.string()),
    revisionSummary: s.optional(s.string()),
    created: s.optional(s.dateTime()),
    revisionUrl: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
