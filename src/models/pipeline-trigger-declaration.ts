import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gitConfigurationSchema, type GitConfiguration } from "./git-configuration.js";

export type PipelineTriggerDeclaration = {
  /**
   * The source provider for the event, such as connections configured for a repository with Git
   * tags, for the specified trigger configuration.
   *
   * @default "CodeStarSourceConnection"
   */
  providerType?: "CodeStarSourceConnection";
  gitConfiguration: GitConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineTriggerDeclarationSchema: Schema<PipelineTriggerDeclaration> =
  s.object<PipelineTriggerDeclaration>(
    {
      providerType: s.defaulted(s.literal("CodeStarSourceConnection"), "CodeStarSourceConnection"),
      gitConfiguration: gitConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
