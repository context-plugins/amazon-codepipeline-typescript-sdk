import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAcknowledgeThirdPartyJobSchema,
  type XAmzTargetAcknowledgeThirdPartyJob,
} from "../models/xamz-target-acknowledge-third-party-job.js";
import {
  xAmzTargetCreateCustomActionTypeSchema,
  type XAmzTargetCreateCustomActionType,
} from "../models/xamz-target-create-custom-action-type.js";
import {
  xAmzTargetCreatePipelineSchema,
  type XAmzTargetCreatePipeline,
} from "../models/xamz-target-create-pipeline.js";
import {
  xAmzTargetDeleteCustomActionTypeSchema,
  type XAmzTargetDeleteCustomActionType,
} from "../models/xamz-target-delete-custom-action-type.js";
import {
  xAmzTargetDeletePipelineSchema,
  type XAmzTargetDeletePipeline,
} from "../models/xamz-target-delete-pipeline.js";
import {
  xAmzTargetDeleteWebhookSchema,
  type XAmzTargetDeleteWebhook,
} from "../models/xamz-target-delete-webhook.js";
import {
  xAmzTargetDeregisterWebhookWithThirdPartySchema,
  type XAmzTargetDeregisterWebhookWithThirdParty,
} from "../models/xamz-target-deregister-webhook-with-third-party.js";
import {
  xAmzTargetDisableStageTransitionSchema,
  type XAmzTargetDisableStageTransition,
} from "../models/xamz-target-disable-stage-transition.js";
import {
  xAmzTargetEnableStageTransitionSchema,
  type XAmzTargetEnableStageTransition,
} from "../models/xamz-target-enable-stage-transition.js";
import {
  xAmzTargetGetActionTypeSchema,
  type XAmzTargetGetActionType,
} from "../models/xamz-target-get-action-type.js";
import {
  xAmzTargetGetJobDetailsSchema,
  type XAmzTargetGetJobDetails,
} from "../models/xamz-target-get-job-details.js";
import {
  xAmzTargetGetPipelineExecutionSchema,
  type XAmzTargetGetPipelineExecution,
} from "../models/xamz-target-get-pipeline-execution.js";
import {
  xAmzTargetGetPipelineStateSchema,
  type XAmzTargetGetPipelineState,
} from "../models/xamz-target-get-pipeline-state.js";
import {
  xAmzTargetGetPipelineSchema,
  type XAmzTargetGetPipeline,
} from "../models/xamz-target-get-pipeline.js";
import {
  xAmzTargetGetThirdPartyJobDetailsSchema,
  type XAmzTargetGetThirdPartyJobDetails,
} from "../models/xamz-target-get-third-party-job-details.js";
import {
  xAmzTargetListActionExecutionsSchema,
  type XAmzTargetListActionExecutions,
} from "../models/xamz-target-list-action-executions.js";
import {
  xAmzTargetListActionTypesSchema,
  type XAmzTargetListActionTypes,
} from "../models/xamz-target-list-action-types.js";
import {
  xAmzTargetListPipelineExecutionsSchema,
  type XAmzTargetListPipelineExecutions,
} from "../models/xamz-target-list-pipeline-executions.js";
import {
  xAmzTargetListPipelinesSchema,
  type XAmzTargetListPipelines,
} from "../models/xamz-target-list-pipelines.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetListWebhooksSchema,
  type XAmzTargetListWebhooks,
} from "../models/xamz-target-list-webhooks.js";
import {
  xAmzTargetPollForJobsSchema,
  type XAmzTargetPollForJobs,
} from "../models/xamz-target-poll-for-jobs.js";
import {
  xAmzTargetPollForThirdPartyJobsSchema,
  type XAmzTargetPollForThirdPartyJobs,
} from "../models/xamz-target-poll-for-third-party-jobs.js";
import {
  xAmzTargetPutActionRevisionSchema,
  type XAmzTargetPutActionRevision,
} from "../models/xamz-target-put-action-revision.js";
import {
  xAmzTargetPutApprovalResultSchema,
  type XAmzTargetPutApprovalResult,
} from "../models/xamz-target-put-approval-result.js";
import {
  xAmzTargetPutJobFailureResultSchema,
  type XAmzTargetPutJobFailureResult,
} from "../models/xamz-target-put-job-failure-result.js";
import {
  xAmzTargetPutJobSuccessResultSchema,
  type XAmzTargetPutJobSuccessResult,
} from "../models/xamz-target-put-job-success-result.js";
import {
  xAmzTargetPutThirdPartyJobFailureResultSchema,
  type XAmzTargetPutThirdPartyJobFailureResult,
} from "../models/xamz-target-put-third-party-job-failure-result.js";
import {
  xAmzTargetPutThirdPartyJobSuccessResultSchema,
  type XAmzTargetPutThirdPartyJobSuccessResult,
} from "../models/xamz-target-put-third-party-job-success-result.js";
import { xAmzTargetPutWebhookSchema, type XAmzTargetPutWebhook } from "../models/xamz-target-put-webhook.js";
import {
  xAmzTargetRegisterWebhookWithThirdPartySchema,
  type XAmzTargetRegisterWebhookWithThirdParty,
} from "../models/xamz-target-register-webhook-with-third-party.js";
import {
  xAmzTargetRetryStageExecutionSchema,
  type XAmzTargetRetryStageExecution,
} from "../models/xamz-target-retry-stage-execution.js";
import {
  xAmzTargetStartPipelineExecutionSchema,
  type XAmzTargetStartPipelineExecution,
} from "../models/xamz-target-start-pipeline-execution.js";
import {
  xAmzTargetStopPipelineExecutionSchema,
  type XAmzTargetStopPipelineExecution,
} from "../models/xamz-target-stop-pipeline-execution.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateActionTypeSchema,
  type XAmzTargetUpdateActionType,
} from "../models/xamz-target-update-action-type.js";
import {
  xAmzTargetUpdatePipelineSchema,
  type XAmzTargetUpdatePipeline,
} from "../models/xamz-target-update-pipeline.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AwsCodepipeline {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Acknowledge Job
   *
   * @remarks
   * Returns information about a specified job and whether that job has been received by the job
   * worker. Used for custom actions only.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.AcknowledgeJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acknowledgeJob(
    request: AwsCodepipeline.AcknowledgeJobRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.AcknowledgeJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AcknowledgeJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.AcknowledgeJobError,
      },
      options,
    );
  }

  /**
   * Acknowledge Third Party Job
   *
   * @remarks
   * Confirms a job worker has received the specified job. Used for partner actions only.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.AcknowledgeThirdPartyJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acknowledgeThirdPartyJob(
    request: AwsCodepipeline.AcknowledgeThirdPartyJobRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.AcknowledgeThirdPartyJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AcknowledgeThirdPartyJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAcknowledgeThirdPartyJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.AcknowledgeThirdPartyJobError,
      },
      options,
    );
  }

  /**
   * Create Custom Action Type
   *
   * @remarks
   * Creates a new custom action that can be used in all pipelines associated with the Amazon Web
   * Services account. Only used for custom actions.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.CreateCustomActionTypeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCustomActionType(
    request: AwsCodepipeline.CreateCustomActionTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.CreateCustomActionTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCustomActionType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateCustomActionTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.CreateCustomActionTypeError,
      },
      options,
    );
  }

  /**
   * Create Pipeline
   *
   * @remarks
   * Creates a pipeline. In the pipeline structure, you must include either artifactStore or
   * artifactStores in your pipeline, but you cannot use both. If you create a cross-region action
   * in your pipeline, you must use artifactStores.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.CreatePipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPipeline(
    request: AwsCodepipeline.CreatePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.CreatePipelineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePipeline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreatePipelineSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.CreatePipelineError,
      },
      options,
    );
  }

  /**
   * Delete Custom Action Type
   *
   * @remarks
   * Marks a custom action as deleted. PollForJobs for the custom action fails after the action is
   * marked for deletion. Used for custom actions only. To re-create a custom action after it has
   * been deleted you must use a string in the version field that has never been used before. This
   * string can be an incremented version number, for example. To restore a deleted custom action,
   * use a JSON file that is identical to the deleted action, including the original string in the
   * version field.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.DeleteCustomActionTypeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCustomActionType(
    request: AwsCodepipeline.DeleteCustomActionTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.DeleteCustomActionTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCustomActionType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteCustomActionTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.DeleteCustomActionTypeError,
      },
      options,
    );
  }

  /**
   * Delete Pipeline
   *
   * @remarks
   * Deletes the specified pipeline.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.DeletePipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePipeline(
    request: AwsCodepipeline.DeletePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.DeletePipelineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePipeline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeletePipelineSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.DeletePipelineError,
      },
      options,
    );
  }

  /**
   * Delete Webhook
   *
   * @remarks
   * Deletes a previously created webhook by name. Deleting the webhook stops CodePipeline from
   * starting a pipeline every time an external event occurs. The API returns successfully when
   * trying to delete a webhook that is already deleted. If a deleted webhook is re-created by
   * calling PutWebhook with the same name, it will have a different URL.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.DeleteWebhookError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWebhook(
    request: AwsCodepipeline.DeleteWebhookRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.DeleteWebhookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteWebhook"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteWebhookSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.DeleteWebhookError,
      },
      options,
    );
  }

  /**
   * Deregister Webhook With Third Party
   *
   * @remarks
   * Removes the connection between the webhook that was created by CodePipeline and the external
   * tool with events to be detected. Currently supported only for webhooks that target an action
   * type of GitHub.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.DeregisterWebhookWithThirdPartyError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterWebhookWithThirdParty(
    request: AwsCodepipeline.DeregisterWebhookWithThirdPartyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.DeregisterWebhookWithThirdPartyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeregisterWebhookWithThirdParty"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeregisterWebhookWithThirdPartySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.DeregisterWebhookWithThirdPartyError,
      },
      options,
    );
  }

  /**
   * Disable Stage Transition
   *
   * @remarks
   * Prevents artifacts in a pipeline from transitioning to the next stage in the pipeline.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.DisableStageTransitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableStageTransition(
    request: AwsCodepipeline.DisableStageTransitionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.DisableStageTransitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableStageTransition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisableStageTransitionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.DisableStageTransitionError,
      },
      options,
    );
  }

  /**
   * Enable Stage Transition
   *
   * @remarks
   * Enables artifacts in a pipeline to transition to a stage in a pipeline.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.EnableStageTransitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableStageTransition(
    request: AwsCodepipeline.EnableStageTransitionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.EnableStageTransitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableStageTransition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEnableStageTransitionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.EnableStageTransitionError,
      },
      options,
    );
  }

  /**
   * Get Action Type
   *
   * @remarks
   * Returns information about an action type created for an external provider, where the action is
   * to be used by customers of the external provider. The action can be created with any supported
   * integration model.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.GetActionTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getActionType(
    request: AwsCodepipeline.GetActionTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.GetActionTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetActionType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetActionTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.GetActionTypeError,
      },
      options,
    );
  }

  /**
   * Get Job Details
   *
   * @remarks
   * Returns information about a job. Used for custom actions only. When this API is called,
   * CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the
   * pipeline, if the action requires access to that S3 bucket for input or output artifacts. This
   * API also returns any secret values defined for the action.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.GetJobDetailsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getJobDetails(
    request: AwsCodepipeline.GetJobDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.GetJobDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetJobDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetJobDetailsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.GetJobDetailsError,
      },
      options,
    );
  }

  /**
   * Get Pipeline
   *
   * @remarks
   * Returns the metadata, structure, stages, and actions of a pipeline. Can be used to return the
   * entire structure of a pipeline in JSON format, which can then be modified and used to update
   * the pipeline structure with UpdatePipeline.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.GetPipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPipeline(
    request: AwsCodepipeline.GetPipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.GetPipelineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPipeline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetPipelineSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.GetPipelineError,
      },
      options,
    );
  }

  /**
   * Get Pipeline Execution
   *
   * @remarks
   * Returns information about an execution of a pipeline, including details about artifacts, the
   * pipeline execution ID, and the name, version, and status of the pipeline.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.GetPipelineExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPipelineExecution(
    request: AwsCodepipeline.GetPipelineExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.GetPipelineExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPipelineExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetPipelineExecutionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.GetPipelineExecutionError,
      },
      options,
    );
  }

  /**
   * Get Pipeline State
   *
   * @remarks
   * Returns information about the state of a pipeline, including the stages and actions. Values
   * returned in the revisionId and revisionUrl fields indicate the source revision information,
   * such as the commit ID, for the current state.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.GetPipelineStateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPipelineState(
    request: AwsCodepipeline.GetPipelineStateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.GetPipelineStateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPipelineState"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetPipelineStateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.GetPipelineStateError,
      },
      options,
    );
  }

  /**
   * Get Third Party Job Details
   *
   * @remarks
   * Requests the details of a job for a third party action. Used for partner actions only. When
   * this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store
   * artifacts for the pipeline, if the action requires access to that S3 bucket for input or output
   * artifacts. This API also returns any secret values defined for the action.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.GetThirdPartyJobDetailsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getThirdPartyJobDetails(
    request: AwsCodepipeline.GetThirdPartyJobDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.GetThirdPartyJobDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetThirdPartyJobDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetThirdPartyJobDetailsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.GetThirdPartyJobDetailsError,
      },
      options,
    );
  }

  /**
   * List Action Executions
   *
   * @remarks
   * Lists the action executions that have occurred in a pipeline.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.ListActionExecutionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listActionExecutions(
    request: AwsCodepipeline.ListActionExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.ListActionExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListActionExecutions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListActionExecutionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.ListActionExecutionsError,
      },
      options,
    );
  }

  /**
   * List Action Types
   *
   * @remarks
   * Gets a summary of all CodePipeline action types associated with your account.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.ListActionTypesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listActionTypes(
    request: AwsCodepipeline.ListActionTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.ListActionTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListActionTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListActionTypesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.ListActionTypesError,
      },
      options,
    );
  }

  /**
   * List Pipeline Executions
   *
   * @remarks
   * Gets a summary of the most recent executions for a pipeline. When applying the filter for
   * pipeline executions that have succeeded in the stage, the operation returns all executions in
   * the current pipeline version beginning on February 1, 2024.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.ListPipelineExecutionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPipelineExecutions(
    request: AwsCodepipeline.ListPipelineExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.ListPipelineExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPipelineExecutions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPipelineExecutionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.ListPipelineExecutionsError,
      },
      options,
    );
  }

  /**
   * List Pipelines
   *
   * @remarks
   * Gets a summary of all of the pipelines associated with your account.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.ListPipelinesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPipelines(
    request: AwsCodepipeline.ListPipelinesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.ListPipelinesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPipelines"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPipelinesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.ListPipelinesError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Gets the set of key-value pairs (metadata) that are used to manage the resource.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.ListTagsForResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: AwsCodepipeline.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Webhooks
   *
   * @remarks
   * Gets a listing of all the webhooks in this Amazon Web Services Region for this account. The
   * output lists all webhooks and includes the webhook URL and ARN and the configuration for each
   * webhook. If a secret token was provided, it will be redacted in the response.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.ListWebhooksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWebhooks(
    request: AwsCodepipeline.ListWebhooksRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.ListWebhooksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListWebhooks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListWebhooksSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.ListWebhooksError,
      },
      options,
    );
  }

  /**
   * Poll For Jobs
   *
   * @remarks
   * Returns information about any jobs for CodePipeline to act on. PollForJobs is valid only for
   * action types with "Custom" in the owner field. If the action type contains AWS or ThirdParty in
   * the owner field, the PollForJobs action returns an error. When this API is called, CodePipeline
   * returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if
   * the action requires access to that S3 bucket for input or output artifacts. This API also
   * returns any secret values defined for the action.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.PollForJobsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  pollForJobs(
    request: AwsCodepipeline.PollForJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.PollForJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PollForJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPollForJobsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.PollForJobsError,
      },
      options,
    );
  }

  /**
   * Poll For Third Party Jobs
   *
   * @remarks
   * Determines whether there are any third party jobs for a job worker to act on. Used for partner
   * actions only. When this API is called, CodePipeline returns temporary credentials for the S3
   * bucket used to store artifacts for the pipeline, if the action requires access to that S3
   * bucket for input or output artifacts.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.PollForThirdPartyJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  pollForThirdPartyJobs(
    request: AwsCodepipeline.PollForThirdPartyJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.PollForThirdPartyJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PollForThirdPartyJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPollForThirdPartyJobsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.PollForThirdPartyJobsError,
      },
      options,
    );
  }

  /**
   * Put Action Revision
   *
   * @remarks
   * Provides information to CodePipeline about new revisions to a source.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.PutActionRevisionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putActionRevision(
    request: AwsCodepipeline.PutActionRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.PutActionRevisionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutActionRevision"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutActionRevisionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.PutActionRevisionError,
      },
      options,
    );
  }

  /**
   * Put Approval Result
   *
   * @remarks
   * Provides the response to a manual approval request to CodePipeline. Valid responses include
   * Approved and Rejected.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.PutApprovalResultError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putApprovalResult(
    request: AwsCodepipeline.PutApprovalResultRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.PutApprovalResultError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutApprovalResult"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutApprovalResultSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.PutApprovalResultError,
      },
      options,
    );
  }

  /**
   * Put Job Failure Result
   *
   * @remarks
   * Represents the failure of a job as returned to the pipeline by a job worker. Used for custom
   * actions only.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.PutJobFailureResultError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putJobFailureResult(
    request: AwsCodepipeline.PutJobFailureResultRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.PutJobFailureResultError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutJobFailureResult"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutJobFailureResultSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.PutJobFailureResultError,
      },
      options,
    );
  }

  /**
   * Put Job Success Result
   *
   * @remarks
   * Represents the success of a job as returned to the pipeline by a job worker. Used for custom
   * actions only.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.PutJobSuccessResultError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putJobSuccessResult(
    request: AwsCodepipeline.PutJobSuccessResultRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.PutJobSuccessResultError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutJobSuccessResult"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutJobSuccessResultSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.PutJobSuccessResultError,
      },
      options,
    );
  }

  /**
   * Put Third Party Job Failure Result
   *
   * @remarks
   * Represents the failure of a third party job as returned to the pipeline by a job worker. Used
   * for partner actions only.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.PutThirdPartyJobFailureResultError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putThirdPartyJobFailureResult(
    request: AwsCodepipeline.PutThirdPartyJobFailureResultRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.PutThirdPartyJobFailureResultError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutThirdPartyJobFailureResult"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutThirdPartyJobFailureResultSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.PutThirdPartyJobFailureResultError,
      },
      options,
    );
  }

  /**
   * Put Third Party Job Success Result
   *
   * @remarks
   * Represents the success of a third party job as returned to the pipeline by a job worker. Used
   * for partner actions only.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.PutThirdPartyJobSuccessResultError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putThirdPartyJobSuccessResult(
    request: AwsCodepipeline.PutThirdPartyJobSuccessResultRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.PutThirdPartyJobSuccessResultError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutThirdPartyJobSuccessResult"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutThirdPartyJobSuccessResultSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.PutThirdPartyJobSuccessResultError,
      },
      options,
    );
  }

  /**
   * Put Webhook
   *
   * @remarks
   * Defines a webhook and returns a unique webhook URL generated by CodePipeline. This URL can be
   * supplied to third party source hosting providers to call every time there's a code change. When
   * CodePipeline receives a POST request on this URL, the pipeline defined in the webhook is
   * started as long as the POST request satisfied the authentication and filtering requirements
   * supplied when defining the webhook. RegisterWebhookWithThirdParty and
   * DeregisterWebhookWithThirdParty APIs can be used to automatically configure supported third
   * parties to call the generated webhook URL. When creating CodePipeline webhooks, do not use your
   * own credentials or reuse the same secret token across multiple webhooks. For optimal security,
   * generate a unique secret token for each webhook you create. The secret token is an arbitrary
   * string that you provide, which GitHub uses to compute and sign the webhook payloads sent to
   * CodePipeline, for protecting the integrity and authenticity of the webhook payloads. Using your
   * own credentials or reusing the same token across multiple webhooks can lead to security
   * vulnerabilities. If a secret token was provided, it will be redacted in the response.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.PutWebhookError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putWebhook(
    request: AwsCodepipeline.PutWebhookRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.PutWebhookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutWebhook"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutWebhookSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.PutWebhookError,
      },
      options,
    );
  }

  /**
   * Register Webhook With Third Party
   *
   * @remarks
   * Configures a connection between the webhook that was created and the external tool with events
   * to be detected.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.RegisterWebhookWithThirdPartyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerWebhookWithThirdParty(
    request: AwsCodepipeline.RegisterWebhookWithThirdPartyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.RegisterWebhookWithThirdPartyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterWebhookWithThirdParty"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRegisterWebhookWithThirdPartySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.RegisterWebhookWithThirdPartyError,
      },
      options,
    );
  }

  /**
   * Retry Stage Execution
   *
   * @remarks
   * You can retry a stage that has failed without having to run a pipeline again from the
   * beginning. You do this by either retrying the failed actions in a stage or by retrying all
   * actions in the stage starting from the first action in the stage. When you retry the failed
   * actions in a stage, all actions that are still in progress continue working, and failed actions
   * are triggered again. When you retry a failed stage from the first action in the stage, the
   * stage cannot have any actions in progress. Before a stage can be retried, it must either have
   * all actions failed or some actions failed and some succeeded.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.RetryStageExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  retryStageExecution(
    request: AwsCodepipeline.RetryStageExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.RetryStageExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RetryStageExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRetryStageExecutionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.RetryStageExecutionError,
      },
      options,
    );
  }

  /**
   * Start Pipeline Execution
   *
   * @remarks
   * Starts the specified pipeline. Specifically, it begins processing the latest commit to the
   * source location specified as part of the pipeline.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.StartPipelineExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startPipelineExecution(
    request: AwsCodepipeline.StartPipelineExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.StartPipelineExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartPipelineExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartPipelineExecutionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.StartPipelineExecutionError,
      },
      options,
    );
  }

  /**
   * Stop Pipeline Execution
   *
   * @remarks
   * Stops the specified pipeline execution. You choose to either stop the pipeline execution by
   * completing in-progress actions without starting subsequent actions, or by abandoning
   * in-progress actions. While completing or abandoning in-progress actions, the pipeline execution
   * is in a Stopping state. After all in-progress actions are completed or abandoned, the pipeline
   * execution is in a Stopped state.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.StopPipelineExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopPipelineExecution(
    request: AwsCodepipeline.StopPipelineExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.StopPipelineExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopPipelineExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopPipelineExecutionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.StopPipelineExecutionError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds to or modifies the tags of the given resource. Tags are metadata that can be used to
   * manage a resource.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.TagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: AwsCodepipeline.TagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes tags from an Amazon Web Services resource.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: AwsCodepipeline.UntagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Action Type
   *
   * @remarks
   * Updates an action type that was created with any supported integration model, where the action
   * type is to be used by customers of the action type provider. Use a JSON file with the action
   * definition and UpdateActionType to provide the full structure.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.UpdateActionTypeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateActionType(
    request: AwsCodepipeline.UpdateActionTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.UpdateActionTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateActionType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateActionTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.UpdateActionTypeError,
      },
      options,
    );
  }

  /**
   * Update Pipeline
   *
   * @remarks
   * Updates a specified pipeline with edits or changes to its structure. Use a JSON file with the
   * pipeline structure and UpdatePipeline to provide the full structure of the pipeline. Updating
   * the pipeline increases the version number of the pipeline by 1.
   *
   * @returns Success
   *
   * @throws {@link AwsCodepipeline.UpdatePipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePipeline(
    request: AwsCodepipeline.UpdatePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsCodepipeline.UpdatePipelineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePipeline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdatePipelineSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsCodepipeline.UpdatePipelineError,
      },
      options,
    );
  }
}

export namespace AwsCodepipeline {
  export type AcknowledgeJobRequest = {
    xAmzTarget: XAmzTarget;
  };

  export class AcknowledgeJobError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AcknowledgeJobError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type AcknowledgeThirdPartyJobRequest = {
    xAmzTarget: XAmzTargetAcknowledgeThirdPartyJob;
  };

  export class AcknowledgeThirdPartyJobError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AcknowledgeThirdPartyJobError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateCustomActionTypeRequest = {
    xAmzTarget: XAmzTargetCreateCustomActionType;
  };

  export class CreateCustomActionTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomActionTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreatePipelineRequest = {
    xAmzTarget: XAmzTargetCreatePipeline;
  };

  export class CreatePipelineError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePipelineError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCustomActionTypeRequest = {
    xAmzTarget: XAmzTargetDeleteCustomActionType;
  };

  export class DeleteCustomActionTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomActionTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeletePipelineRequest = {
    xAmzTarget: XAmzTargetDeletePipeline;
  };

  export class DeletePipelineError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeletePipelineError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteWebhookRequest = {
    xAmzTarget: XAmzTargetDeleteWebhook;
  };

  export class DeleteWebhookError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWebhookError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeregisterWebhookWithThirdPartyRequest = {
    xAmzTarget: XAmzTargetDeregisterWebhookWithThirdParty;
  };

  export class DeregisterWebhookWithThirdPartyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterWebhookWithThirdPartyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisableStageTransitionRequest = {
    xAmzTarget: XAmzTargetDisableStageTransition;
  };

  export class DisableStageTransitionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableStageTransitionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type EnableStageTransitionRequest = {
    xAmzTarget: XAmzTargetEnableStageTransition;
  };

  export class EnableStageTransitionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableStageTransitionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetActionTypeRequest = {
    xAmzTarget: XAmzTargetGetActionType;
  };

  export class GetActionTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetActionTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetJobDetailsRequest = {
    xAmzTarget: XAmzTargetGetJobDetails;
  };

  export class GetJobDetailsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetJobDetailsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPipelineRequest = {
    xAmzTarget: XAmzTargetGetPipeline;
  };

  export class GetPipelineError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPipelineError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPipelineExecutionRequest = {
    xAmzTarget: XAmzTargetGetPipelineExecution;
  };

  export class GetPipelineExecutionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPipelineExecutionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPipelineStateRequest = {
    xAmzTarget: XAmzTargetGetPipelineState;
  };

  export class GetPipelineStateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPipelineStateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetThirdPartyJobDetailsRequest = {
    xAmzTarget: XAmzTargetGetThirdPartyJobDetails;
  };

  export class GetThirdPartyJobDetailsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetThirdPartyJobDetailsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListActionExecutionsRequest = {
    xAmzTarget: XAmzTargetListActionExecutions;
  };

  export class ListActionExecutionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListActionExecutionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListActionTypesRequest = {
    xAmzTarget: XAmzTargetListActionTypes;
  };

  export class ListActionTypesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListActionTypesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPipelineExecutionsRequest = {
    xAmzTarget: XAmzTargetListPipelineExecutions;
  };

  export class ListPipelineExecutionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPipelineExecutionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPipelinesRequest = {
    xAmzTarget: XAmzTargetListPipelines;
  };

  export class ListPipelinesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPipelinesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequest = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListWebhooksRequest = {
    xAmzTarget: XAmzTargetListWebhooks;
  };

  export class ListWebhooksError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListWebhooksError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PollForJobsRequest = {
    xAmzTarget: XAmzTargetPollForJobs;
  };

  export class PollForJobsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PollForJobsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PollForThirdPartyJobsRequest = {
    xAmzTarget: XAmzTargetPollForThirdPartyJobs;
  };

  export class PollForThirdPartyJobsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PollForThirdPartyJobsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutActionRevisionRequest = {
    xAmzTarget: XAmzTargetPutActionRevision;
  };

  export class PutActionRevisionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutActionRevisionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutApprovalResultRequest = {
    xAmzTarget: XAmzTargetPutApprovalResult;
  };

  export class PutApprovalResultError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutApprovalResultError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutJobFailureResultRequest = {
    xAmzTarget: XAmzTargetPutJobFailureResult;
  };

  export class PutJobFailureResultError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutJobFailureResultError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutJobSuccessResultRequest = {
    xAmzTarget: XAmzTargetPutJobSuccessResult;
  };

  export class PutJobSuccessResultError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutJobSuccessResultError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutThirdPartyJobFailureResultRequest = {
    xAmzTarget: XAmzTargetPutThirdPartyJobFailureResult;
  };

  export class PutThirdPartyJobFailureResultError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutThirdPartyJobFailureResultError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutThirdPartyJobSuccessResultRequest = {
    xAmzTarget: XAmzTargetPutThirdPartyJobSuccessResult;
  };

  export class PutThirdPartyJobSuccessResultError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutThirdPartyJobSuccessResultError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutWebhookRequest = {
    xAmzTarget: XAmzTargetPutWebhook;
  };

  export class PutWebhookError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutWebhookError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RegisterWebhookWithThirdPartyRequest = {
    xAmzTarget: XAmzTargetRegisterWebhookWithThirdParty;
  };

  export class RegisterWebhookWithThirdPartyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RegisterWebhookWithThirdPartyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RetryStageExecutionRequest = {
    xAmzTarget: XAmzTargetRetryStageExecution;
  };

  export class RetryStageExecutionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RetryStageExecutionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type StartPipelineExecutionRequest = {
    xAmzTarget: XAmzTargetStartPipelineExecution;
  };

  export class StartPipelineExecutionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartPipelineExecutionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type StopPipelineExecutionRequest = {
    xAmzTarget: XAmzTargetStopPipelineExecution;
  };

  export class StopPipelineExecutionError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopPipelineExecutionError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequest = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequest = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateActionTypeRequest = {
    xAmzTarget: XAmzTargetUpdateActionType;
  };

  export class UpdateActionTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateActionTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePipelineRequest = {
    xAmzTarget: XAmzTargetUpdatePipeline;
  };

  export class UpdatePipelineError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePipelineError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
