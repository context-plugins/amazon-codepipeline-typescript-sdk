import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAcknowledgeThirdPartyJobOutputSchema,
  type StatusAcknowledgeThirdPartyJobOutput,
} from "./status-acknowledge-third-party-job-output.js";

export type AcknowledgeThirdPartyJobOutput = {
  /** The status information for the third party job, if any. */
  status?: StatusAcknowledgeThirdPartyJobOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acknowledgeThirdPartyJobOutputSchema: Schema<AcknowledgeThirdPartyJobOutput> =
  s.object<AcknowledgeThirdPartyJobOutput>(
    {
      status: s.optional(s.lazy(() => statusAcknowledgeThirdPartyJobOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
