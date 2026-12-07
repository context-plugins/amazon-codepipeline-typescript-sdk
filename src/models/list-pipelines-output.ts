import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineSummarySchema, type PipelineSummary } from "./pipeline-summary.js";

export type ListPipelinesOutput = {
  /** The list of pipelines. */
  pipelines?: PipelineSummary[];
  /**
   * If the amount of returned information is significantly large, an identifier is also returned.
   * It can be used in a subsequent list pipelines call to return the next set of pipelines in the
   * list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelinesOutputSchema: Schema<ListPipelinesOutput> = s.object<ListPipelinesOutput>(
  {
    pipelines: s.optional(s.array(s.lazy(() => pipelineSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
