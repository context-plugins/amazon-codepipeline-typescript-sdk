import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookFilterRule = {
  /**
   * A JsonPath expression that is applied to the body/payload of the webhook. The value selected by
   * the JsonPath expression must match the value specified in the MatchEquals field. Otherwise, the
   * request is ignored. For more information, see Java JsonPath implementation in GitHub.
   */
  jsonPath: string;
  /**
   * The value selected by the JsonPath expression must match what is supplied in the MatchEquals
   * field. Otherwise, the request is ignored. Properties from the target action configuration can
   * be included as placeholders in this value by surrounding the action configuration key with
   * curly brackets. For example, if the value supplied here is "refs/heads/{Branch}" and the target
   * action has an action configuration property called "Branch" with a value of "main", the
   * MatchEquals value is evaluated as "refs/heads/main". For a list of action configuration
   * properties for built-in action types, see Pipeline
   */
  matchEquals?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookFilterRuleSchema: Schema<WebhookFilterRule> = s.object<WebhookFilterRule>(
  {
    jsonPath: s.string(),
    matchEquals: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
