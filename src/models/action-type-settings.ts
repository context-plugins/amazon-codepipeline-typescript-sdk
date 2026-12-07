import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionTypeSettings = {
  /**
   * The URL of a sign-up page where users can sign up for an external service and perform initial
   * configuration of the action provided by that service.
   */
  thirdPartyConfigurationUrl?: string;
  /**
   * The URL returned to the CodePipeline console that provides a deep link to the resources of the
   * external system, such as the configuration page for a CodeDeploy deployment group. This link is
   * provided as part of the action display in the pipeline.
   */
  entityUrlTemplate?: string;
  /**
   * The URL returned to the CodePipeline console that contains a link to the top-level landing page
   * for the external system, such as the console page for CodeDeploy. This link is shown on the
   * pipeline view page in the CodePipeline console and provides a link to the execution entity of
   * the external action.
   */
  executionUrlTemplate?: string;
  /**
   * The URL returned to the CodePipeline console that contains a link to the page where customers
   * can update or change the configuration of the external action.
   */
  revisionUrlTemplate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTypeSettingsSchema: Schema<ActionTypeSettings> = s.object<ActionTypeSettings>(
  {
    thirdPartyConfigurationUrl: s.optional(s.string()),
    entityUrlTemplate: s.optional(s.string()),
    executionUrlTemplate: s.optional(s.string()),
    revisionUrlTemplate: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
