import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobDataSchema, type JobData } from "./job-data.js";

export type Job = {
  /** The unique system-generated ID of the job. */
  id?: string;
  data?: JobData;
  /**
   * A system-generated random number that CodePipeline uses to ensure that the job is being worked
   * on by only one job worker. Use this number in an AcknowledgeJob request.
   */
  nonce?: string;
  /** The ID of the Amazon Web Services account to use when performing the job. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSchema: Schema<Job> = s.object<Job>(
  {
    id: s.optional(s.string()),
    data: s.optional(s.lazy(() => jobDataSchema)),
    nonce: s.optional(s.string()),
    accountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
