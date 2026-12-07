import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { artifactDetailsSchema, type ArtifactDetails } from "./artifact-details.js";
import {
  ruleConfigurationPropertySchema,
  type RuleConfigurationProperty,
} from "./rule-configuration-property.js";
import { ruleTypeIdSchema, type RuleTypeId } from "./rule-type-id.js";
import { ruleTypeSettingsSchema, type RuleTypeSettings } from "./rule-type-settings.js";

export type RuleType = {
  id: RuleTypeId;
  settings?: RuleTypeSettings;
  /** The configuration properties for the rule type. */
  ruleConfigurationProperties?: RuleConfigurationProperty[];
  inputArtifactDetails: ArtifactDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleTypeSchema: Schema<RuleType> = s.object<RuleType>(
  {
    id: ruleTypeIdSchema,
    settings: s.optional(s.lazy(() => ruleTypeSettingsSchema)),
    ruleConfigurationProperties: s.optional(s.array(s.lazy(() => ruleConfigurationPropertySchema))),
    inputArtifactDetails: artifactDetailsSchema,
  },
  { additionalProperties: s.json() },
);
