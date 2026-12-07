import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeIdSchema, type ActionTypeId } from "./action-type-id.js";

export type PollForThirdPartyJobsInput = {
  actionTypeId: ActionTypeId;
  /** The maximum number of jobs to return in a poll for jobs call. */
  maxBatchSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pollForThirdPartyJobsInputSchema: Schema<PollForThirdPartyJobsInput> =
  s.object<PollForThirdPartyJobsInput>(
    {
      actionTypeId: actionTypeIdSchema,
      maxBatchSize: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
