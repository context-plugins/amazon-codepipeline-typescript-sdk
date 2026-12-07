import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CurrentRevision = {
  /** The revision ID of the current version of an artifact. */
  revision: string;
  /** The change identifier for the current revision. */
  changeIdentifier: string;
  /**
   * The date and time when the most recent revision of the artifact was created, in timestamp
   * format.
   */
  created?: Date;
  /** The summary of the most recent revision of the artifact. */
  revisionSummary?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currentRevisionSchema: Schema<CurrentRevision> = s.object<CurrentRevision>(
  {
    revision: s.string(),
    changeIdentifier: s.string(),
    created: s.optional(s.dateTime()),
    revisionSummary: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
