import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcknowledgeThirdPartyJobInput = {
  /** The unique system-generated ID of the job. */
  jobId: string;
  /**
   * A system-generated random number that CodePipeline uses to ensure that the job is being worked
   * on by only one job worker. Get this number from the response to a GetThirdPartyJobDetails
   * request.
   */
  nonce: string;
  /**
   * The clientToken portion of the clientId and clientToken pair used to verify that the calling
   * entity is allowed access to the job and its details.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acknowledgeThirdPartyJobInputSchema: Schema<AcknowledgeThirdPartyJobInput> =
  s.object<AcknowledgeThirdPartyJobInput>(
    {
      jobId: s.string(),
      nonce: s.string(),
      clientToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
