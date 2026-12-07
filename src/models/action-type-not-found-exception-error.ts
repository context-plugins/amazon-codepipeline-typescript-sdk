import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionTypeNotFoundExceptionError = {
  /** The message provided to the user in the event of an exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTypeNotFoundExceptionErrorSchema: Schema<ActionTypeNotFoundExceptionError> =
  s.object<ActionTypeNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
