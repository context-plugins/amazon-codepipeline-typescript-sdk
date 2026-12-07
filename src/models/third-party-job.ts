import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThirdPartyJob = {
  /**
   * The clientToken portion of the clientId and clientToken pair used to verify that the calling
   * entity is allowed access to the job and its details.
   */
  clientId?: string;
  /** The identifier used to identify the job in CodePipeline. */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thirdPartyJobSchema: Schema<ThirdPartyJob> = s.object<ThirdPartyJob>(
  {
    clientId: s.optional(s.string()),
    jobId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
