import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPollForJobs = {
  CodePipeline20150709PollForJobs: "CodePipeline_20150709.PollForJobs",
} as const;
export type XAmzTargetPollForJobs =
  | (typeof XAmzTargetPollForJobs)[keyof typeof XAmzTargetPollForJobs]
  | (string & {});

export const xAmzTargetPollForJobsSchema: EnumSchema<XAmzTargetPollForJobs> =
  s.enumOf<XAmzTargetPollForJobs>(XAmzTargetPollForJobs);
