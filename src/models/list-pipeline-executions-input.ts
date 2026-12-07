import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineExecutionFilterSchema, type PipelineExecutionFilter } from "./pipeline-execution-filter.js";

export type ListPipelineExecutionsInput = {
  /** The name of the pipeline for which you want to get execution summary information. */
  pipelineName: string;
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value. Pipeline history is limited to the most
   * recent 12 months, based on pipeline execution start times. Default value is 100.
   */
  maxResults?: number;
  filter?: PipelineExecutionFilter;
  /**
   * The token that was returned from the previous ListPipelineExecutions call, which can be used to
   * return the next set of pipeline executions in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelineExecutionsInputSchema: Schema<ListPipelineExecutionsInput> =
  s.object<ListPipelineExecutionsInput>(
    {
      pipelineName: s.string(),
      maxResults: s.optional(s.int()),
      filter: s.optional(s.lazy(() => pipelineExecutionFilterSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
