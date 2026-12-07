import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationException = {
  /** The message provided to the user in the event of an exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionSchema: Schema<ValidationException> = s.object<ValidationException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
