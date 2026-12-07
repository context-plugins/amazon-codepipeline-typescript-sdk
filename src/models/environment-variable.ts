import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeEnvironmentVariableSchema, type TypeEnvironmentVariable } from "./type-environment-variable.js";

export type EnvironmentVariable = {
  /** The environment variable name in the key-value pair. */
  name: string;
  /** The environment variable value in the key-value pair. */
  value: string;
  /**
   * Specifies the type of use for the environment variable value. The value can be either PLAINTEXT
   * or SECRETS_MANAGER. If the value is SECRETS_MANAGER, provide the Secrets reference in the
   * EnvironmentVariable value.
   */
  type?: TypeEnvironmentVariable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentVariableSchema: Schema<EnvironmentVariable> = s.object<EnvironmentVariable>(
  {
    name: s.string(),
    value: s.string(),
    type: s.optional(s.lazy(() => typeEnvironmentVariableSchema)),
  },
  { additionalProperties: s.json() },
);
