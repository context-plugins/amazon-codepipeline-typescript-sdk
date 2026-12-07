<!-- Generated file — do not edit; regenerated with the SDK. -->

# Executions — operations

Accessor: `client.executions` · Source: `src/resources/executions.ts` · 2 operations · Request and error types: namespace `Executions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codepipeline`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getPipelineExecution2

- **Signature**: `getPipelineExecution2(request: Executions.GetPipelineExecution2Request, options?: RequestOptions): ApiPromise<undefined, Executions.GetPipelineExecution2Error>`
- **Wire**: `POST /#GetPipelineExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Executions.GetPipelineExecution2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Executions.GetPipelineExecution2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPipelineExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPipelineExecution` | `xAmzTargetGetPipelineExecutionSchema` | `src/models/xamz-target-get-pipeline-execution.ts` |

### startPipelineExecution2

- **Signature**: `startPipelineExecution2(request: Executions.StartPipelineExecution2Request, options?: RequestOptions): ApiPromise<undefined, Executions.StartPipelineExecution2Error>`
- **Wire**: `POST /#StartPipelineExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Executions.StartPipelineExecution2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Executions.StartPipelineExecution2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartPipelineExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartPipelineExecution` | `xAmzTargetStartPipelineExecutionSchema` | `src/models/xamz-target-start-pipeline-execution.ts` |

