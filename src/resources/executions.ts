import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetGetPipelineExecutionSchema,
  type XAmzTargetGetPipelineExecution,
} from "../models/xamz-target-get-pipeline-execution.js";
import {
  xAmzTargetStartPipelineExecutionSchema,
  type XAmzTargetStartPipelineExecution,
} from "../models/xamz-target-start-pipeline-execution.js";
import type { Servers } from "../servers.js";

export class Executions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link Executions.GetPipelineExecution2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPipelineExecution2(
    request: Executions.GetPipelineExecution2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Executions.GetPipelineExecution2Error> {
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
        errorFactory: Executions.GetPipelineExecution2Error,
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
   * @throws {@link Executions.StartPipelineExecution2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startPipelineExecution2(
    request: Executions.StartPipelineExecution2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Executions.StartPipelineExecution2Error> {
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
        errorFactory: Executions.StartPipelineExecution2Error,
      },
      options,
    );
  }
}

export namespace Executions {
  export type GetPipelineExecution2Request = {
    xAmzTarget: XAmzTargetGetPipelineExecution;
  };

  export class GetPipelineExecution2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPipelineExecution2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartPipelineExecution2Request = {
    xAmzTarget: XAmzTargetStartPipelineExecution;
  };

  export class StartPipelineExecution2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartPipelineExecution2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }
}
