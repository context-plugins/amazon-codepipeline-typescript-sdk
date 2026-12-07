import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobWorkerExecutorConfigurationSchema,
  type JobWorkerExecutorConfiguration,
} from "./job-worker-executor-configuration.js";
import {
  lambdaExecutorConfigurationSchema,
  type LambdaExecutorConfiguration,
} from "./lambda-executor-configuration.js";

export type ExecutorConfiguration = {
  lambdaExecutorConfiguration?: LambdaExecutorConfiguration;
  jobWorkerExecutorConfiguration?: JobWorkerExecutorConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executorConfigurationSchema: Schema<ExecutorConfiguration> = s.object<ExecutorConfiguration>(
  {
    lambdaExecutorConfiguration: s.optional(s.lazy(() => lambdaExecutorConfigurationSchema)),
    jobWorkerExecutorConfiguration: s.optional(s.lazy(() => jobWorkerExecutorConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
