import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { artifactDetailSchema, type ArtifactDetail } from "./artifact-detail.js";
import { ruleTypeIdSchema, type RuleTypeId } from "./rule-type-id.js";

export type RuleExecutionInput = {
  ruleTypeId?: RuleTypeId;
  /** Configuration data for a rule execution, such as the resolved values for that run. */
  configuration?: Record<string, string>;
  /**
   * Configuration data for a rule execution with all variable references replaced with their real
   * values for the execution.
   */
  resolvedConfiguration?: Record<string, string>;
  /**
   * The ARN of the IAM service role that performs the declared rule. This is assumed through the
   * roleArn for the pipeline.
   */
  roleArn?: string;
  /** The Amazon Web Services Region for the rule, such as us-east-1. */
  region?: string;
  /** Details of input artifacts of the rule that correspond to the rule execution. */
  inputArtifacts?: ArtifactDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleExecutionInputSchema: Schema<RuleExecutionInput> = s.object<RuleExecutionInput>(
  {
    ruleTypeId: s.optional(s.lazy(() => ruleTypeIdSchema)),
    configuration: s.optional(s.record(s.string(), s.string())),
    resolvedConfiguration: s.optional(s.record(s.string(), s.string())),
    roleArn: s.optional(s.string()),
    region: s.optional(s.string()),
    inputArtifacts: s.optional(s.array(s.lazy(() => artifactDetailSchema))),
  },
  { additionalProperties: s.json() },
);
