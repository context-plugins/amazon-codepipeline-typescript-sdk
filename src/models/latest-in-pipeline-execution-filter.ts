import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { startTimeRangeSchema, type StartTimeRange } from "./start-time-range.js";

export type LatestInPipelineExecutionFilter = {
  /** The execution ID for the latest execution in the pipeline. */
  pipelineExecutionId: string;
  /**
   * The start time to filter on for the latest execution in the pipeline. Valid options: All Latest
   */
  startTimeRange: StartTimeRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const latestInPipelineExecutionFilterSchema: Schema<LatestInPipelineExecutionFilter> =
  s.object<LatestInPipelineExecutionFilter>(
    {
      pipelineExecutionId: s.string(),
      startTimeRange: startTimeRangeSchema,
    },
    { additionalProperties: s.json() },
  );
