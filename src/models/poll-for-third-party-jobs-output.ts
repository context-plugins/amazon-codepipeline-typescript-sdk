import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thirdPartyJobSchema, type ThirdPartyJob } from "./third-party-job.js";

export type PollForThirdPartyJobsOutput = {
  /** Information about the jobs to take action on. */
  jobs?: ThirdPartyJob[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pollForThirdPartyJobsOutputSchema: Schema<PollForThirdPartyJobsOutput> =
  s.object<PollForThirdPartyJobsOutput>(
    {
      jobs: s.optional(s.array(s.lazy(() => thirdPartyJobSchema))),
    },
    { additionalProperties: s.json() },
  );
