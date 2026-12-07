import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionConfigurationSchema, type ActionConfiguration } from "./action-configuration.js";
import { actionTypeIdSchema, type ActionTypeId } from "./action-type-id.js";
import { artifactSchema, type Artifact } from "./artifact.js";
import { awsSessionCredentialsSchema, type AwsSessionCredentials } from "./aws-session-credentials.js";
import { encryptionKeySchema, type EncryptionKey } from "./encryption-key.js";
import { pipelineContextSchema, type PipelineContext } from "./pipeline-context.js";

export type JobData = {
  actionTypeId?: ActionTypeId;
  actionConfiguration?: ActionConfiguration;
  pipelineContext?: PipelineContext;
  /** The artifact supplied to the job. */
  inputArtifacts?: Artifact[];
  /** The output of the job. */
  outputArtifacts?: Artifact[];
  artifactCredentials?: AwsSessionCredentials;
  /**
   * A system-generated token, such as a deployment ID, required by a job to continue the job
   * asynchronously.
   */
  continuationToken?: string;
  encryptionKey?: EncryptionKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobDataSchema: Schema<JobData> = s.object<JobData>(
  {
    actionTypeId: s.optional(s.lazy(() => actionTypeIdSchema)),
    actionConfiguration: s.optional(s.lazy(() => actionConfigurationSchema)),
    pipelineContext: s.optional(s.lazy(() => pipelineContextSchema)),
    inputArtifacts: s.optional(s.array(s.lazy(() => artifactSchema))),
    outputArtifacts: s.optional(s.array(s.lazy(() => artifactSchema))),
    artifactCredentials: s.optional(s.lazy(() => awsSessionCredentialsSchema)),
    continuationToken: s.optional(s.string()),
    encryptionKey: s.optional(s.lazy(() => encryptionKeySchema)),
  },
  { additionalProperties: s.json() },
);
