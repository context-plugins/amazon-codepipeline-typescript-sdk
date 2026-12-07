import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SucceededInStageFilter = {
  /**
   * The name of the stage for filtering for pipeline executions where the stage was successful in
   * the current pipeline version.
   */
  stageName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const succeededInStageFilterSchema: Schema<SucceededInStageFilter> = s.object<SucceededInStageFilter>(
  {
    stageName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
