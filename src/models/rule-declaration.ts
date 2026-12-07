import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputArtifactSchema, type InputArtifact } from "./input-artifact.js";
import { ruleTypeIdSchema, type RuleTypeId } from "./rule-type-id.js";

export type RuleDeclaration = {
  /** The name of the rule that is created for the condition, such as VariableCheck. */
  name: string;
  ruleTypeId: RuleTypeId;
  /** The action configuration fields for the rule. */
  configuration?: Record<string, string>;
  /**
   * The shell commands to run with your commands rule in CodePipeline. All commands are supported
   * except multi-line formats. While CodeBuild logs and permissions are used, you do not need to
   * create any resources in CodeBuild. Using compute time for this action will incur separate
   * charges in CodeBuild.
   */
  commands?: string[];
  /** The input artifacts fields for the rule, such as specifying an input file for the rule. */
  inputArtifacts?: InputArtifact[];
  /** The pipeline role ARN associated with the rule. */
  roleArn?: string;
  /** The Region for the condition associated with the rule. */
  region?: string;
  /** The action timeout for the rule. */
  timeoutInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleDeclarationSchema: Schema<RuleDeclaration> = s.object<RuleDeclaration>(
  {
    name: s.string(),
    ruleTypeId: ruleTypeIdSchema,
    configuration: s.optional(s.record(s.string(), s.string())),
    commands: s.optional(s.array(s.string())),
    inputArtifacts: s.optional(s.array(s.lazy(() => inputArtifactSchema))),
    roleArn: s.optional(s.string()),
    region: s.optional(s.string()),
    timeoutInMinutes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
