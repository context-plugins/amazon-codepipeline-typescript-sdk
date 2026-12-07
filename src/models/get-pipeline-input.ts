import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPipelineInput = {
  /**
   * The name of the pipeline for which you want to get information. Pipeline names must be unique
   * in an Amazon Web Services account.
   */
  name: string;
  /**
   * The version number of the pipeline. If you do not specify a version, defaults to the current
   * version.
   */
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPipelineInputSchema: Schema<GetPipelineInput> = s.object<GetPipelineInput>(
  {
    name: s.string(),
    version: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
