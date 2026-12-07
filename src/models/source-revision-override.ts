import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { revisionTypeSchema, type RevisionType } from "./revision-type.js";

export type SourceRevisionOverride = {
  /** The name of the action where the override will be applied. */
  actionName: string;
  /**
   * The type of source revision, based on the source provider. For example, the revision type for
   * the CodeCommit action provider is the commit ID.
   */
  revisionType: RevisionType;
  /**
   * The source revision, or version of your source artifact, with the changes that you want to run
   * in the pipeline execution.
   */
  revisionValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceRevisionOverrideSchema: Schema<SourceRevisionOverride> = s.object<SourceRevisionOverride>(
  {
    actionName: s.string(),
    revisionType: revisionTypeSchema,
    revisionValue: s.string(),
  },
  { additionalProperties: s.json() },
);
