import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeIdSchema, type ActionTypeId } from "./action-type-id.js";
import { artifactDetailSchema, type ArtifactDetail } from "./artifact-detail.js";

export type ActionExecutionInput = {
  actionTypeId?: ActionTypeId;
  /** Configuration data for an action execution. */
  configuration?: Record<string, string>;
  /**
   * Configuration data for an action execution with all variable references replaced with their
   * real values for the execution.
   */
  resolvedConfiguration?: Record<string, string>;
  /**
   * The ARN of the IAM service role that performs the declared action. This is assumed through the
   * roleArn for the pipeline.
   */
  roleArn?: string;
  /** The Amazon Web Services Region for the action, such as us-east-1. */
  region?: string;
  /** Details of input artifacts of the action that correspond to the action execution. */
  inputArtifacts?: ArtifactDetail[];
  /**
   * The variable namespace associated with the action. All variables produced as output by this
   * action fall under this namespace.
   */
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExecutionInputSchema: Schema<ActionExecutionInput> = s.object<ActionExecutionInput>(
  {
    actionTypeId: s.optional(s.lazy(() => actionTypeIdSchema)),
    configuration: s.optional(s.record(s.string(), s.string())),
    resolvedConfiguration: s.optional(s.record(s.string(), s.string())),
    roleArn: s.optional(s.string()),
    region: s.optional(s.string()),
    inputArtifacts: s.optional(s.array(s.lazy(() => artifactDetailSchema))),
    namespace: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
