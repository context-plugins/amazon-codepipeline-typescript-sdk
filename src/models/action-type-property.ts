import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionTypeProperty = {
  /** The property name that is displayed to users. */
  name: string;
  /** Whether the configuration property is an optional value. */
  optional: boolean;
  /** Whether the configuration property is a key. */
  key: boolean;
  /**
   * Whether to omit the field value entered by the customer in the log. If true, the value is not
   * saved in CloudTrail logs for the action execution.
   */
  noEcho: boolean;
  /**
   * Indicates that the property is used with polling. An action type can have up to one queryable
   * property. If it has one, that property must be both required and not secret.
   */
  queryable?: boolean;
  /** The description of the property that is displayed to users. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTypePropertySchema: Schema<ActionTypeProperty> = s.object<ActionTypeProperty>(
  {
    name: s.string(),
    optional: s.boolean(),
    key: s.boolean(),
    noEcho: s.boolean(),
    queryable: s.optional(s.boolean()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
