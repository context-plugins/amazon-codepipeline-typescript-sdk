import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutApprovalResultOutput = {
  /** The timestamp showing when the approval or rejection was submitted. */
  approvedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putApprovalResultOutputSchema: Schema<PutApprovalResultOutput> =
  s.object<PutApprovalResultOutput>(
    {
      approvedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
