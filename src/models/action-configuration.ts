import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionConfiguration = {
  /** The configuration data for the action. */
  configuration?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionConfigurationSchema: Schema<ActionConfiguration> = s.object<ActionConfiguration>(
  {
    configuration: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
