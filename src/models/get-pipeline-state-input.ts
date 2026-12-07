import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPipelineStateInput = {
  /** The name of the pipeline about which you want to get information. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPipelineStateInputSchema: Schema<GetPipelineStateInput> = s.object<GetPipelineStateInput>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
