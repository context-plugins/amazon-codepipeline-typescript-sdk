import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the type of use for the environment variable value. The value can be either PLAINTEXT
 * or SECRETS_MANAGER. If the value is SECRETS_MANAGER, provide the Secrets reference in the
 * EnvironmentVariable value.
 */
export const TypeEnvironmentVariable = {
  Plaintext: "PLAINTEXT",
  SecretsManager: "SECRETS_MANAGER",
} as const;
export type TypeEnvironmentVariable =
  | (typeof TypeEnvironmentVariable)[keyof typeof TypeEnvironmentVariable]
  | (string & {});

export const typeEnvironmentVariableSchema: EnumSchema<TypeEnvironmentVariable> =
  s.enumOf<TypeEnvironmentVariable>(TypeEnvironmentVariable);
