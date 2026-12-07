<!-- Generated file — do not edit; regenerated with the SDK. -->

# Pipelines — operations

Accessor: `client.pipelines` · Source: `src/resources/pipelines.ts` · 5 operations · Request and error types: namespace `Pipelines`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codepipeline`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPipeline2

- **Signature**: `createPipeline2(request: Pipelines.CreatePipeline2Request, options?: RequestOptions): ApiPromise<undefined, Pipelines.CreatePipeline2Error>`
- **Wire**: `POST /#CreatePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Pipelines.CreatePipeline2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.CreatePipeline2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePipeline` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePipeline` | `xAmzTargetCreatePipelineSchema` | `src/models/xamz-target-create-pipeline.ts` |

### deletePipeline2

- **Signature**: `deletePipeline2(request: Pipelines.DeletePipeline2Request, options?: RequestOptions): ApiPromise<undefined, Pipelines.DeletePipeline2Error>`
- **Wire**: `POST /#DeletePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Pipelines.DeletePipeline2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.DeletePipeline2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeletePipeline` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeletePipeline` | `xAmzTargetDeletePipelineSchema` | `src/models/xamz-target-delete-pipeline.ts` |

### getPipeline2

- **Signature**: `getPipeline2(request: Pipelines.GetPipeline2Request, options?: RequestOptions): ApiPromise<undefined, Pipelines.GetPipeline2Error>`
- **Wire**: `POST /#GetPipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Pipelines.GetPipeline2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.GetPipeline2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPipeline` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPipeline` | `xAmzTargetGetPipelineSchema` | `src/models/xamz-target-get-pipeline.ts` |

### listPipelines2

- **Signature**: `listPipelines2(request: Pipelines.ListPipelines2Request, options?: RequestOptions): ApiPromise<undefined, Pipelines.ListPipelines2Error>`
- **Wire**: `POST /#ListPipelines`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Pipelines.ListPipelines2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.ListPipelines2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPipelines` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPipelines` | `xAmzTargetListPipelinesSchema` | `src/models/xamz-target-list-pipelines.ts` |

### updatePipeline2

- **Signature**: `updatePipeline2(request: Pipelines.UpdatePipeline2Request, options?: RequestOptions): ApiPromise<undefined, Pipelines.UpdatePipeline2Error>`
- **Wire**: `POST /#UpdatePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Pipelines.UpdatePipeline2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.UpdatePipeline2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePipeline` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePipeline` | `xAmzTargetUpdatePipelineSchema` | `src/models/xamz-target-update-pipeline.ts` |

