import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureDetailsSchema, type FailureDetails } from "./failure-details.js";

export type PutThirdPartyJobFailureResultInput = {
  /** The ID of the job that failed. This is the same ID returned from PollForThirdPartyJobs. */
  jobId: string;
  /**
   * The clientToken portion of the clientId and clientToken pair used to verify that the calling
   * entity is allowed access to the job and its details.
   */
  clientToken: string;
  failureDetails: FailureDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putThirdPartyJobFailureResultInputSchema: Schema<PutThirdPartyJobFailureResultInput> =
  s.object<PutThirdPartyJobFailureResultInput>(
    {
      jobId: s.string(),
      clientToken: s.string(),
      failureDetails: failureDetailsSchema,
    },
    { additionalProperties: s.json() },
  );
