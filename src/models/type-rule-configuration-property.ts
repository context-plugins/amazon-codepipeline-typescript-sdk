import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the configuration property. */
export const TypeRuleConfigurationProperty = {
  String: "String",
  Number: "Number",
  Boolean: "Boolean",
} as const;
export type TypeRuleConfigurationProperty =
  | (typeof TypeRuleConfigurationProperty)[keyof typeof TypeRuleConfigurationProperty]
  | (string & {});

export const typeRuleConfigurationPropertySchema: EnumSchema<TypeRuleConfigurationProperty> =
  s.enumOf<TypeRuleConfigurationProperty>(TypeRuleConfigurationProperty);
