import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thirdPartyJobDetailsSchema, type ThirdPartyJobDetails } from "./third-party-job-details.js";

export type GetThirdPartyJobDetailsOutput = {
  jobDetails?: ThirdPartyJobDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getThirdPartyJobDetailsOutputSchema: Schema<GetThirdPartyJobDetailsOutput> =
  s.object<GetThirdPartyJobDetailsOutput>(
    {
      jobDetails: s.optional(s.lazy(() => thirdPartyJobDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
