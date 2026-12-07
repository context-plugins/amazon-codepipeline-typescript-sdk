import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreatePipelineSchema,
  type XAmzTargetCreatePipeline,
} from "../models/xamz-target-create-pipeline.js";
import {
  xAmzTargetDeletePipelineSchema,
  type XAmzTargetDeletePipeline,
} from "../models/xamz-target-delete-pipeline.js";
import {
  xAmzTargetGetPipelineSchema,
  type XAmzTargetGetPipeline,
} from "../models/xamz-target-get-pipeline.js";
import {
  xAmzTargetListPipelinesSchema,
  type XAmzTargetListPipelines,
} from "../models/xamz-target-list-pipelines.js";
import {
  xAmzTargetUpdatePipelineSchema,
  type XAmzTargetUpdatePipeline,
} from "../models/xamz-target-update-pipeline.js";
import type { Servers } from "../servers.js";

export class Pipelines {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link Pipelines.CreatePipeline2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPipeline2(
    request: Pipelines.CreatePipeline2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Pipelines.CreatePipeline2Error> {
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
        errorFactory: Pipelines.CreatePipeline2Error,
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
   * @throws {@link Pipelines.DeletePipeline2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePipeline2(
    request: Pipelines.DeletePipeline2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Pipelines.DeletePipeline2Error> {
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
        errorFactory: Pipelines.DeletePipeline2Error,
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
   * @throws {@link Pipelines.GetPipeline2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPipeline2(
    request: Pipelines.GetPipeline2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Pipelines.GetPipeline2Error> {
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
        errorFactory: Pipelines.GetPipeline2Error,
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
   * @throws {@link Pipelines.ListPipelines2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPipelines2(
    request: Pipelines.ListPipelines2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Pipelines.ListPipelines2Error> {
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
        errorFactory: Pipelines.ListPipelines2Error,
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
   * @throws {@link Pipelines.UpdatePipeline2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodepipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePipeline2(
    request: Pipelines.UpdatePipeline2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Pipelines.UpdatePipeline2Error> {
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
        errorFactory: Pipelines.UpdatePipeline2Error,
      },
      options,
    );
  }
}

export namespace Pipelines {
  export type CreatePipeline2Request = {
    xAmzTarget: XAmzTargetCreatePipeline;
  };

  export class CreatePipeline2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePipeline2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeletePipeline2Request = {
    xAmzTarget: XAmzTargetDeletePipeline;
  };

  export class DeletePipeline2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeletePipeline2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPipeline2Request = {
    xAmzTarget: XAmzTargetGetPipeline;
  };

  export class GetPipeline2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPipeline2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPipelines2Request = {
    xAmzTarget: XAmzTargetListPipelines;
  };

  export class ListPipelines2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPipelines2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePipeline2Request = {
    xAmzTarget: XAmzTargetUpdatePipeline;
  };

  export class UpdatePipeline2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePipeline2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
