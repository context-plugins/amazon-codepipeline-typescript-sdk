import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  latestInPipelineExecutionFilterSchema,
  type LatestInPipelineExecutionFilter,
} from "./latest-in-pipeline-execution-filter.js";

export type RuleExecutionFilter = {
  /** The pipeline execution ID used to filter rule execution history. */
  pipelineExecutionId?: string;
  latestInPipelineExecution?: LatestInPipelineExecutionFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleExecutionFilterSchema: Schema<RuleExecutionFilter> = s.object<RuleExecutionFilter>(
  {
    pipelineExecutionId: s.optional(s.string()),
    latestInPipelineExecution: s.optional(s.lazy(() => latestInPipelineExecutionFilterSchema)),
  },
  { additionalProperties: s.json() },
);
