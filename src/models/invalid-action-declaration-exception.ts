import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidActionDeclarationException = {
  /** The message provided to the user in the event of an exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidActionDeclarationExceptionSchema: Schema<InvalidActionDeclarationException> =
  s.object<InvalidActionDeclarationException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
