import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { succeededInStageFilterSchema, type SucceededInStageFilter } from "./succeeded-in-stage-filter.js";

export type PipelineExecutionFilter = {
  succeededInStage?: SucceededInStageFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineExecutionFilterSchema: Schema<PipelineExecutionFilter> =
  s.object<PipelineExecutionFilter>(
    {
      succeededInStage: s.optional(s.lazy(() => succeededInStageFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
