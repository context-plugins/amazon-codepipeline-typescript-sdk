import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gitPullRequestFilterSchema, type GitPullRequestFilter } from "./git-pull-request-filter.js";
import { gitPushFilterSchema, type GitPushFilter } from "./git-push-filter.js";

export type GitConfiguration = {
  /**
   * The name of the pipeline source action where the trigger configuration, such as Git tags, is
   * specified. The trigger configuration will start the pipeline upon the specified change only.
   * You can only specify one trigger configuration per source action.
   */
  sourceActionName: string;
  /**
   * The field where the repository event that will start the pipeline, such as pushing Git tags, is
   * specified with details.
   */
  push?: GitPushFilter[];
  /**
   * The field where the repository event that will start the pipeline is specified as pull
   * requests.
   */
  pullRequest?: GitPullRequestFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gitConfigurationSchema: Schema<GitConfiguration> = s.object<GitConfiguration>(
  {
    sourceActionName: s.string(),
    push: s.optional(s.array(s.lazy(() => gitPushFilterSchema))),
    pullRequest: s.optional(s.array(s.lazy(() => gitPullRequestFilterSchema))),
  },
  { additionalProperties: s.json() },
);
