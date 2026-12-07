import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeIdSchema, type ActionTypeId } from "./action-type-id.js";
import { environmentVariableSchema, type EnvironmentVariable } from "./environment-variable.js";
import { inputArtifactSchema, type InputArtifact } from "./input-artifact.js";
import { outputArtifactSchema, type OutputArtifact } from "./output-artifact.js";

export type ActionDeclaration = {
  /** The action declaration's name. */
  name: string;
  actionTypeId: ActionTypeId;
  /** The order in which actions are run. */
  runOrder?: number;
  /**
   * The action's configuration. These are key-value pairs that specify input values for an action.
   * For more information, see Action Structure Requirements in CodePipeline . For the list of
   * configuration properties for the CloudFormation action type in CodePipeline, see Configuration
   * Properties Reference in the CloudFormation User Guide. For template snippets with examples, see
   * Using Parameter Override Functions with CodePipeline Pipelines in the CloudFormation User
   * Guide. The values can be represented in either JSON or YAML format. For example, the JSON
   * configuration item format is as follows: JSO
   */
  configuration?: Record<string, string>;
  /**
   * The shell commands to run with your compute action in CodePipeline. All commands are supported
   * except multi-line formats. While CodeBuild logs and permissions are used, you do not need to
   * create any resources in CodeBuild. Using compute time for this action will incur separate
   * charges in CodeBuild.
   */
  commands?: string[];
  /** The name or ID of the result of the action declaration, such as a test or build artifact. */
  outputArtifacts?: OutputArtifact[];
  /** The name or ID of the artifact consumed by the action, such as a test or build artifact. */
  inputArtifacts?: InputArtifact[];
  /**
   * The list of variables that are to be exported from the compute action. This is specifically
   * CodeBuild environment variables as used for that action.
   */
  outputVariables?: string[];
  /**
   * The ARN of the IAM service role that performs the declared action. This is assumed through the
   * roleArn for the pipeline.
   */
  roleArn?: string;
  /** The action declaration's Amazon Web Services Region, such as us-east-1. */
  region?: string;
  /**
   * The variable namespace associated with the action. All variables produced as output by this
   * action fall under this namespace.
   */
  namespace?: string;
  /**
   * A timeout duration in minutes that can be applied against the ActionType’s default timeout
   * value specified in Quotas for CodePipeline . This attribute is available only to the manual
   * approval ActionType.
   */
  timeoutInMinutes?: number;
  /** The environment variables for the action. */
  environmentVariables?: EnvironmentVariable[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeclarationSchema: Schema<ActionDeclaration> = s.object<ActionDeclaration>(
  {
    name: s.string(),
    actionTypeId: actionTypeIdSchema,
    runOrder: s.optional(s.int()),
    configuration: s.optional(s.record(s.string(), s.string())),
    commands: s.optional(s.array(s.string())),
    outputArtifacts: s.optional(s.array(s.lazy(() => outputArtifactSchema))),
    inputArtifacts: s.optional(s.array(s.lazy(() => inputArtifactSchema))),
    outputVariables: s.optional(s.array(s.string())),
    roleArn: s.optional(s.string()),
    region: s.optional(s.string()),
    namespace: s.optional(s.string()),
    timeoutInMinutes: s.optional(s.int()),
    environmentVariables: s.optional(s.array(s.lazy(() => environmentVariableSchema))),
  },
  { additionalProperties: s.json() },
);
