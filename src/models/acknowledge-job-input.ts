import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcknowledgeJobInput = {
  /** The unique system-generated ID of the job for which you want to confirm receipt. */
  jobId: string;
  /**
   * A system-generated random number that CodePipeline uses to ensure that the job is being worked
   * on by only one job worker. Get this number from the response of the PollForJobs request that
   * returned this job.
   */
  nonce: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acknowledgeJobInputSchema: Schema<AcknowledgeJobInput> = s.object<AcknowledgeJobInput>(
  {
    jobId: s.string(),
    nonce: s.string(),
  },
  { additionalProperties: s.json() },
);
