import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureDetailsSchema, type FailureDetails } from "./failure-details.js";

export type PutJobFailureResultInput = {
  /**
   * The unique system-generated ID of the job that failed. This is the same ID returned from
   * PollForJobs.
   */
  jobId: string;
  failureDetails: FailureDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putJobFailureResultInputSchema: Schema<PutJobFailureResultInput> =
  s.object<PutJobFailureResultInput>(
    {
      jobId: s.string(),
      failureDetails: failureDetailsSchema,
    },
    { additionalProperties: s.json() },
  );
