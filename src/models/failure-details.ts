import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeFailureDetailsSchema, type TypeFailureDetails } from "./type-failure-details.js";

export type FailureDetails = {
  /** The type of the failure. */
  type: TypeFailureDetails;
  /** The message about the failure. */
  message: string;
  /** The external ID of the run of the action that failed. */
  externalExecutionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureDetailsSchema: Schema<FailureDetails> = s.object<FailureDetails>(
  {
    type: typeFailureDetailsSchema,
    message: s.string(),
    externalExecutionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
