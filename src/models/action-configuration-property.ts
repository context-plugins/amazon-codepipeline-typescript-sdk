import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type ActionConfigurationProperty = {
  /** The name of the action configuration property. */
  name: string;
  /** Whether the configuration property is a required value. */
  required: boolean;
  /** Whether the configuration property is a key. */
  key: boolean;
  /**
   * Whether the configuration property is secret. Secrets are hidden from all calls except for
   * GetJobDetails, GetThirdPartyJobDetails, PollForJobs, and PollForThirdPartyJobs. When updating a
   * pipeline, passing * * * * * without changing any other values of the action preserves the
   * previous value of the secret.
   */
  secret: boolean;
  /**
   * Indicates that the property is used with PollForJobs. When creating a custom action, an action
   * can have up to one queryable property. If it has one, that property must be both required and
   * not secret. If you create a pipeline with a custom action type, and that custom action contains
   * a queryable property, the value for that configuration property is subject to other
   * restrictions. The value must be less than or equal to twenty (20) characters. The value can
   * contain only alphanumeric characters, underscores, and hyphens.
   */
  queryable?: boolean;
  /** The description of the action configuration property that is displayed to users. */
  description?: string;
  /** The type of the configuration property. */
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionConfigurationPropertySchema: Schema<ActionConfigurationProperty> =
  s.object<ActionConfigurationProperty>(
    {
      name: s.string(),
      required: s.boolean(),
      key: s.boolean(),
      secret: s.boolean(),
      queryable: s.optional(s.boolean()),
      description: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeSchema)),
    },
    { additionalProperties: s.json() },
  );
