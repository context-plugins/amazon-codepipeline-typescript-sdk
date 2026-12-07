import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobDetailsSchema, type JobDetails } from "./job-details.js";

export type GetJobDetailsOutput = {
  jobDetails?: JobDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getJobDetailsOutputSchema: Schema<GetJobDetailsOutput> = s.object<GetJobDetailsOutput>(
  {
    jobDetails: s.optional(s.lazy(() => jobDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
