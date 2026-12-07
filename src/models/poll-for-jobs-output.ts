import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSchema, type Job } from "./job.js";

export type PollForJobsOutput = {
  /** Information about the jobs to take action on. */
  jobs?: Job[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pollForJobsOutputSchema: Schema<PollForJobsOutput> = s.object<PollForJobsOutput>(
  {
    jobs: s.optional(s.array(s.lazy(() => jobSchema))),
  },
  { additionalProperties: s.json() },
);
