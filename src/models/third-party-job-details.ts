import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thirdPartyJobDataSchema, type ThirdPartyJobData } from "./third-party-job-data.js";

export type ThirdPartyJobDetails = {
  /** The identifier used to identify the job details in CodePipeline. */
  id?: string;
  data?: ThirdPartyJobData;
  /**
   * A system-generated random number that CodePipeline uses to ensure that the job is being worked
   * on by only one job worker. Use this number in an AcknowledgeThirdPartyJob request.
   */
  nonce?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thirdPartyJobDetailsSchema: Schema<ThirdPartyJobDetails> = s.object<ThirdPartyJobDetails>(
  {
    id: s.optional(s.string()),
    data: s.optional(s.lazy(() => thirdPartyJobDataSchema)),
    nonce: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
