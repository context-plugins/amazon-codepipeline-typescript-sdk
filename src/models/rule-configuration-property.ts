import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeRuleConfigurationPropertySchema,
  type TypeRuleConfigurationProperty,
} from "./type-rule-configuration-property.js";

export type RuleConfigurationProperty = {
  /** The name of the rule configuration property. */
  name: string;
  /** Whether the configuration property is a required value. */
  required: boolean;
  /** Whether the configuration property is a key. */
  key: boolean;
  /**
   * Whether the configuration property is secret. When updating a pipeline, passing * * * * *
   * without changing any other values of the action preserves the previous value of the secret.
   */
  secret: boolean;
  /**
   * Indicates whether the property can be queried. If you create a pipeline with a condition and
   * rule, and that rule contains a queryable property, the value for that configuration property is
   * subject to other restrictions. The value must be less than or equal to twenty (20) characters.
   * The value can contain only alphanumeric characters, underscores, and hyphens.
   */
  queryable?: boolean;
  /** The description of the action configuration property that is displayed to users. */
  description?: string;
  /** The type of the configuration property. */
  type?: TypeRuleConfigurationProperty;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleConfigurationPropertySchema: Schema<RuleConfigurationProperty> =
  s.object<RuleConfigurationProperty>(
    {
      name: s.string(),
      required: s.boolean(),
      key: s.boolean(),
      secret: s.boolean(),
      queryable: s.optional(s.boolean()),
      description: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeRuleConfigurationPropertySchema)),
    },
    { additionalProperties: s.json() },
  );
