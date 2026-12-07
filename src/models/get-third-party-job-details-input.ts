import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetThirdPartyJobDetailsInput = {
  /** The unique system-generated ID used for identifying the job. */
  jobId: string;
  /**
   * The clientToken portion of the clientId and clientToken pair used to verify that the calling
   * entity is allowed access to the job and its details.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getThirdPartyJobDetailsInputSchema: Schema<GetThirdPartyJobDetailsInput> =
  s.object<GetThirdPartyJobDetailsInput>(
    {
      jobId: s.string(),
      clientToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
