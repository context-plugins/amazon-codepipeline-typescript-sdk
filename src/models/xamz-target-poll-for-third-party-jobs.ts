import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPollForThirdPartyJobs = {
  CodePipeline20150709PollForThirdPartyJobs: "CodePipeline_20150709.PollForThirdPartyJobs",
} as const;
export type XAmzTargetPollForThirdPartyJobs =
  | (typeof XAmzTargetPollForThirdPartyJobs)[keyof typeof XAmzTargetPollForThirdPartyJobs]
  | (string & {});

export const xAmzTargetPollForThirdPartyJobsSchema: EnumSchema<XAmzTargetPollForThirdPartyJobs> =
  s.enumOf<XAmzTargetPollForThirdPartyJobs>(XAmzTargetPollForThirdPartyJobs);
