import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceRevision = {
  /** The name of the action that processed the revision to the source artifact. */
  actionName: string;
  /** The system-generated unique ID that identifies the revision number of the artifact. */
  revisionId?: string;
  /**
   * Summary information about the most recent revision of the artifact. For GitHub and CodeCommit
   * repositories, the commit message. For Amazon S3 buckets or actions, the user-provided content
   * of a codepipeline-artifact-revision-summary key specified in the object metadata.
   */
  revisionSummary?: string;
  /**
   * The commit ID for the artifact revision. For artifacts stored in GitHub or CodeCommit
   * repositories, the commit ID is linked to a commit details page.
   */
  revisionUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceRevisionSchema: Schema<SourceRevision> = s.object<SourceRevision>(
  {
    actionName: s.string(),
    revisionId: s.optional(s.string()),
    revisionSummary: s.optional(s.string()),
    revisionUrl: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
