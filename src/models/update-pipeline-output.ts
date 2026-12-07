import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineDeclarationSchema, type PipelineDeclaration } from "./pipeline-declaration.js";

export type UpdatePipelineOutput = {
  pipeline?: PipelineDeclaration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePipelineOutputSchema: Schema<UpdatePipelineOutput> = s.object<UpdatePipelineOutput>(
  {
    pipeline: s.optional(s.lazy(() => pipelineDeclarationSchema)),
  },
  { additionalProperties: s.json() },
);
