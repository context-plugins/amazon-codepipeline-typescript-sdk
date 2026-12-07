import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineDeclarationSchema, type PipelineDeclaration } from "./pipeline-declaration.js";

export type UpdatePipelineInput = {
  pipeline: PipelineDeclaration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePipelineInputSchema: Schema<UpdatePipelineInput> = s.object<UpdatePipelineInput>(
  {
    pipeline: pipelineDeclarationSchema,
  },
  { additionalProperties: s.json() },
);
