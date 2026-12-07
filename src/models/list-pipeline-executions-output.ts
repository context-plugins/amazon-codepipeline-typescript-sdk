import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipelineExecutionSummarySchema,
  type PipelineExecutionSummary,
} from "./pipeline-execution-summary.js";

export type ListPipelineExecutionsOutput = {
  /** A list of executions in the history of a pipeline. */
  pipelineExecutionSummaries?: PipelineExecutionSummary[];
  /**
   * A token that can be used in the next ListPipelineExecutions call. To view all items in the
   * list, continue to call this operation with each subsequent token until no more nextToken values
   * are returned.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelineExecutionsOutputSchema: Schema<ListPipelineExecutionsOutput> =
  s.object<ListPipelineExecutionsOutput>(
    {
      pipelineExecutionSummaries: s.optional(s.array(s.lazy(() => pipelineExecutionSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
