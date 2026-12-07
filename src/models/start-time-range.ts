import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The start time to filter on for the latest execution in the pipeline. Valid options: All Latest
 */
export const StartTimeRange = {
  Latest: "Latest",
  All: "All",
} as const;
export type StartTimeRange = (typeof StartTimeRange)[keyof typeof StartTimeRange] | (string & {});

export const startTimeRangeSchema: EnumSchema<StartTimeRange> = s.enumOf<StartTimeRange>(StartTimeRange);
