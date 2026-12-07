import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobDataSchema, type JobData } from "./job-data.js";

export type JobDetails = {
  /** The unique system-generated ID of the job. */
  id?: string;
  data?: JobData;
  /** The Amazon Web Services account ID associated with the job. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobDetailsSchema: Schema<JobDetails> = s.object<JobDetails>(
  {
    id: s.optional(s.string()),
    data: s.optional(s.lazy(() => jobDataSchema)),
    accountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
