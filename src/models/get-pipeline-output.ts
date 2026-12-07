import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineDeclarationSchema, type PipelineDeclaration } from "./pipeline-declaration.js";
import { pipelineMetadataSchema, type PipelineMetadata } from "./pipeline-metadata.js";

export type GetPipelineOutput = {
  pipeline?: PipelineDeclaration;
  metadata?: PipelineMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPipelineOutputSchema: Schema<GetPipelineOutput> = s.object<GetPipelineOutput>(
  {
    pipeline: s.optional(s.lazy(() => pipelineDeclarationSchema)),
    metadata: s.optional(s.lazy(() => pipelineMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
