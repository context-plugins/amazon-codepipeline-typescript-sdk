import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executorConfigurationSchema, type ExecutorConfiguration } from "./executor-configuration.js";
import { typeActionTypeExecutorSchema, type TypeActionTypeExecutor } from "./type-action-type-executor.js";

export type ActionTypeExecutor = {
  configuration: ExecutorConfiguration;
  /** The integration model used to create and update the action type, Lambda or JobWorker. */
  type: TypeActionTypeExecutor;
  /**
   * The policy statement that specifies the permissions in the CodePipeline customer account that
   * are needed to successfully run an action. To grant permission to another account, specify the
   * account ID as the Principal, a domain-style identifier defined by the service, for example
   * codepipeline.amazonaws.com. The size of the passed JSON policy document cannot exceed 2048
   * characters.
   */
  policyStatementsTemplate?: string;
  /**
   * The timeout in seconds for the job. An action execution can have multiple jobs. This is the
   * timeout for a single job, not the entire action execution.
   */
  jobTimeout?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTypeExecutorSchema: Schema<ActionTypeExecutor> = s.object<ActionTypeExecutor>(
  {
    configuration: executorConfigurationSchema,
    type: typeActionTypeExecutorSchema,
    policyStatementsTemplate: s.optional(s.string()),
    jobTimeout: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
