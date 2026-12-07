import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionModeSchema, type ExecutionMode } from "./execution-mode.js";
import { pipelineTypeSchema, type PipelineType } from "./pipeline-type.js";

export type PipelineSummary = {
  /** The name of the pipeline. */
  name?: string;
  /** The version number of the pipeline. */
  version?: number;
  /**
   * CodePipeline provides the following pipeline types, which differ in characteristics and price,
   * so that you can tailor your pipeline features and cost to the needs of your applications. V1
   * type pipelines have a JSON structure that contains standard pipeline, stage, and action-level
   * parameters. V2 type pipelines have the same structure as a V1 type, along with additional
   * parameters for release safety and trigger configuration. Including V2 parameters, such as
   * triggers on Git tags, in the pipeline JSON when creating or updating a pipeline will result in
   * the pipeline having the V2 type of pipeline
   */
  pipelineType?: PipelineType;
  /**
   * The method that the pipeline will use to handle multiple executions. The default mode is
   * SUPERSEDED.
   */
  executionMode?: ExecutionMode;
  /** The date and time the pipeline was created, in timestamp format. */
  created?: Date;
  /** The date and time of the last update to the pipeline, in timestamp format. */
  updated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineSummarySchema: Schema<PipelineSummary> = s.object<PipelineSummary>(
  {
    name: s.optional(s.string()),
    version: s.optional(s.int()),
    pipelineType: s.optional(s.lazy(() => pipelineTypeSchema)),
    executionMode: s.optional(s.lazy(() => executionModeSchema)),
    created: s.optional(s.dateTime()),
    updated: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
