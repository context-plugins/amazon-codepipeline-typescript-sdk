import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionConfigurationPropertySchema,
  type ActionConfigurationProperty,
} from "./action-configuration-property.js";
import { actionTypeIdSchema, type ActionTypeId } from "./action-type-id.js";
import { actionTypeSettingsSchema, type ActionTypeSettings } from "./action-type-settings.js";
import { artifactDetailsSchema, type ArtifactDetails } from "./artifact-details.js";

export type ActionType = {
  id: ActionTypeId;
  settings?: ActionTypeSettings;
  /** The configuration properties for the action type. */
  actionConfigurationProperties?: ActionConfigurationProperty[];
  inputArtifactDetails: ArtifactDetails;
  outputArtifactDetails: ArtifactDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTypeSchema: Schema<ActionType> = s.object<ActionType>(
  {
    id: actionTypeIdSchema,
    settings: s.optional(s.lazy(() => actionTypeSettingsSchema)),
    actionConfigurationProperties: s.optional(s.array(s.lazy(() => actionConfigurationPropertySchema))),
    inputArtifactDetails: artifactDetailsSchema,
    outputArtifactDetails: artifactDetailsSchema,
  },
  { additionalProperties: s.json() },
);
