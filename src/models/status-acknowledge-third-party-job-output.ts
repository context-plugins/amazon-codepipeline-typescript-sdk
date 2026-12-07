import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status information for the third party job, if any. */
export const StatusAcknowledgeThirdPartyJobOutput = {
  Created: "Created",
  Queued: "Queued",
  Dispatched: "Dispatched",
  InProgress: "InProgress",
  TimedOut: "TimedOut",
  Succeeded: "Succeeded",
  Failed: "Failed",
} as const;
export type StatusAcknowledgeThirdPartyJobOutput =
  | (typeof StatusAcknowledgeThirdPartyJobOutput)[keyof typeof StatusAcknowledgeThirdPartyJobOutput]
  | (string & {});

export const statusAcknowledgeThirdPartyJobOutputSchema: EnumSchema<StatusAcknowledgeThirdPartyJobOutput> =
  s.enumOf<StatusAcknowledgeThirdPartyJobOutput>(StatusAcknowledgeThirdPartyJobOutput);
