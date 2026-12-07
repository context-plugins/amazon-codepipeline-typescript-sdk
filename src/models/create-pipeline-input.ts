import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineDeclarationSchema, type PipelineDeclaration } from "./pipeline-declaration.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreatePipelineInput = {
  pipeline: PipelineDeclaration;
  /** The tags for the pipeline. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPipelineInputSchema: Schema<CreatePipelineInput> = s.object<CreatePipelineInput>(
  {
    pipeline: pipelineDeclarationSchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
