import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  latestInPipelineExecutionFilterSchema,
  type LatestInPipelineExecutionFilter,
} from "./latest-in-pipeline-execution-filter.js";

export type ActionExecutionFilter = {
  /** The pipeline execution ID used to filter action execution history. */
  pipelineExecutionId?: string;
  latestInPipelineExecution?: LatestInPipelineExecutionFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExecutionFilterSchema: Schema<ActionExecutionFilter> = s.object<ActionExecutionFilter>(
  {
    pipelineExecutionId: s.optional(s.string()),
    latestInPipelineExecution: s.optional(s.lazy(() => latestInPipelineExecutionFilterSchema)),
  },
  { additionalProperties: s.json() },
);
