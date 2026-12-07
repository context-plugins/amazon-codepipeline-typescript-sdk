import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionConfigurationPropertySchema,
  type ActionConfigurationProperty,
} from "./action-configuration-property.js";
import { actionTypeSettingsSchema, type ActionTypeSettings } from "./action-type-settings.js";
import { artifactDetailsSchema, type ArtifactDetails } from "./artifact-details.js";
import {
  categoryCreateCustomActionTypeInputSchema,
  type CategoryCreateCustomActionTypeInput,
} from "./category-create-custom-action-type-input.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateCustomActionTypeInput = {
  /** The category of the custom action, such as a build action or a test action. */
  category: CategoryCreateCustomActionTypeInput;
  /** The provider of the service used in the custom action, such as CodeDeploy. */
  provider: string;
  /** The version identifier of the custom action. */
  version: string;
  settings?: ActionTypeSettings;
  /**
   * The configuration properties for the custom action. You can refer to a name in the
   * configuration properties of the custom action within the URL templates by following the format
   * of {Config:name}, as long as the configuration property is both required and not secret. For
   * more information, see Create a Custom Action for a Pipeline.
   */
  configurationProperties?: ActionConfigurationProperty[];
  inputArtifactDetails: ArtifactDetails;
  outputArtifactDetails: ArtifactDetails;
  /** The tags for the custom action. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCustomActionTypeInputSchema: Schema<CreateCustomActionTypeInput> =
  s.object<CreateCustomActionTypeInput>(
    {
      category: categoryCreateCustomActionTypeInputSchema,
      provider: s.string(),
      version: s.string(),
      settings: s.optional(s.lazy(() => actionTypeSettingsSchema)),
      configurationProperties: s.optional(s.array(s.lazy(() => actionConfigurationPropertySchema))),
      inputArtifactDetails: artifactDetailsSchema,
      outputArtifactDetails: artifactDetailsSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
