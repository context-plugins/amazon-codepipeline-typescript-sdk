import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionTypeArtifactDetails = {
  /**
   * The minimum number of artifacts that can be used with the action type. For example, you should
   * specify a minimum and maximum of zero input artifacts for an action type with a category of
   * source.
   */
  minimumCount: number;
  /**
   * The maximum number of artifacts that can be used with the actiontype. For example, you should
   * specify a minimum and maximum of zero input artifacts for an action type with a category of
   * source.
   */
  maximumCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTypeArtifactDetailsSchema: Schema<ActionTypeArtifactDetails> =
  s.object<ActionTypeArtifactDetails>(
    {
      minimumCount: s.int(),
      maximumCount: s.int(),
    },
    { additionalProperties: s.json() },
  );
