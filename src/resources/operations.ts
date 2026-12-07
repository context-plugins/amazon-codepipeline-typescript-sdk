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
  xAmzTargetListDeployActionExecutionTargetsSchema,
  type XAmzTargetListDeployActionExecutionTargets,
} from "../models/xamz-target-list-deploy-action-execution-targets.js";
import {
  xAmzTargetListRuleExecutionsSchema,
  type XAmzTargetListRuleExecutions,
} from "../models/xamz-target-list-rule-executions.js";
import {
  xAmzTargetListRuleTypesSchema,
  type XAmzTargetListRuleTypes,
} from "../models/xamz-target-list-rule-types.js";
import {
  xAmzTargetOverrideStageConditionSchema,
  type XAmzTargetOverrideStageCondition,
} from "../models/xamz-target-override-stage-condition.js";
import {
  xAmzTargetPollForJobsSchema,
  type XAmzTargetPollForJobs,
} from "../models/xamz-target-poll-for-jobs.js";
import {
  xAmzTargetPollForThirdPartyJobsSchema,
  type XAmzTargetPollForThirdPartyJobs,
} from "../models/xamz-target-poll-for-third-party-jobs.js";
import {
  xAmzTargetRetryStageExecutionSchema,
  type XAmzTargetRetryStageExecution,
} from "../models/xamz-target-retry-stage-execution.js";
import {
  xAmzTargetRollbackStageSchema,
  type XAmzTargetRollbackStage,
} from "../models/xamz-target-rollback-stage.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Operations {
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
   * @throws {@link Operations.AcknowledgeJob2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acknowledgeJob2(
    request: Operations.AcknowledgeJob2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AcknowledgeJob2Error> {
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
        errorFactory: Operations.AcknowledgeJob2Error,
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
   * @throws {@link Operations.AcknowledgeThirdPartyJob2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acknowledgeThirdPartyJob2(
    request: Operations.AcknowledgeThirdPartyJob2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AcknowledgeThirdPartyJob2Error> {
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
        errorFactory: Operations.AcknowledgeThirdPartyJob2Error,
      },
      options,
    );
  }

  /**
   * List Deploy Action Execution Targets
   *
   * @remarks
   * Lists the targets for the deploy action.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListDeployActionExecutionTargetsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDeployActionExecutionTargets(
    request: Operations.ListDeployActionExecutionTargetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListDeployActionExecutionTargetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDeployActionExecutionTargets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListDeployActionExecutionTargetsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListDeployActionExecutionTargetsError,
      },
      options,
    );
  }

  /**
   * List Rule Executions
   *
   * @remarks
   * Lists the rule executions that have occurred in a pipeline configured for conditions with
   * rules.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRuleExecutionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRuleExecutions(
    request: Operations.ListRuleExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListRuleExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRuleExecutions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRuleExecutionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListRuleExecutionsError,
      },
      options,
    );
  }

  /**
   * List Rule Types
   *
   * @remarks
   * Lists the rules for the condition. For more information about conditions, see Stage conditions
   * and How do stage conditions work?.For more information about rules, see the CodePipeline rule
   * reference.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRuleTypesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRuleTypes(
    request: Operations.ListRuleTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListRuleTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRuleTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRuleTypesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListRuleTypesError,
      },
      options,
    );
  }

  /**
   * Override Stage Condition
   *
   * @remarks
   * Used to override a stage condition. For more information about conditions, see Stage conditions
   * and How do stage conditions work?.
   *
   * @returns Success
   *
   * @throws {@link Operations.OverrideStageConditionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  overrideStageCondition(
    request: Operations.OverrideStageConditionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.OverrideStageConditionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#OverrideStageCondition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetOverrideStageConditionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.OverrideStageConditionError,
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
   * @throws {@link Operations.PollForJobs2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  pollForJobs2(
    request: Operations.PollForJobs2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PollForJobs2Error> {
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
        errorFactory: Operations.PollForJobs2Error,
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
   * @throws {@link Operations.PollForThirdPartyJobs2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  pollForThirdPartyJobs2(
    request: Operations.PollForThirdPartyJobs2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PollForThirdPartyJobs2Error> {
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
        errorFactory: Operations.PollForThirdPartyJobs2Error,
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
   * @throws {@link Operations.RetryStageExecution2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  retryStageExecution2(
    request: Operations.RetryStageExecution2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RetryStageExecution2Error> {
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
        errorFactory: Operations.RetryStageExecution2Error,
      },
      options,
    );
  }

  /**
   * Rollback Stage
   *
   * @remarks
   * Rolls back a stage execution.
   *
   * @returns Success
   *
   * @throws {@link Operations.RollbackStageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rollbackStage(
    request: Operations.RollbackStageRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RollbackStageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RollbackStage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRollbackStageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RollbackStageError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AcknowledgeJob2Request = {
    xAmzTarget: XAmzTarget;
  };

  export class AcknowledgeJob2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AcknowledgeJob2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type AcknowledgeThirdPartyJob2Request = {
    xAmzTarget: XAmzTargetAcknowledgeThirdPartyJob;
  };

  export class AcknowledgeThirdPartyJob2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AcknowledgeThirdPartyJob2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDeployActionExecutionTargetsRequest = {
    xAmzTarget: XAmzTargetListDeployActionExecutionTargets;
  };

  export class ListDeployActionExecutionTargetsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListDeployActionExecutionTargetsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRuleExecutionsRequest = {
    xAmzTarget: XAmzTargetListRuleExecutions;
  };

  export class ListRuleExecutionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRuleExecutionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRuleTypesRequest = {
    xAmzTarget: XAmzTargetListRuleTypes;
  };

  export class ListRuleTypesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRuleTypesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type OverrideStageConditionRequest = {
    xAmzTarget: XAmzTargetOverrideStageCondition;
  };

  export class OverrideStageConditionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<OverrideStageConditionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type PollForJobs2Request = {
    xAmzTarget: XAmzTargetPollForJobs;
  };

  export class PollForJobs2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PollForJobs2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PollForThirdPartyJobs2Request = {
    xAmzTarget: XAmzTargetPollForThirdPartyJobs;
  };

  export class PollForThirdPartyJobs2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PollForThirdPartyJobs2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RetryStageExecution2Request = {
    xAmzTarget: XAmzTargetRetryStageExecution;
  };

  export class RetryStageExecution2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RetryStageExecution2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type RollbackStageRequest = {
    xAmzTarget: XAmzTargetRollbackStage;
  };

  export class RollbackStageError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RollbackStageError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
