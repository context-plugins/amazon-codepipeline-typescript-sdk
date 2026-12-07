<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsCodepipeline — operations

Accessor: `client.awsCodepipeline` · Source: `src/resources/aws-codepipeline.ts` · 39 operations · Request and error types: namespace `AwsCodepipeline`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codepipeline`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acknowledgeJob

- **Signature**: `acknowledgeJob(request: AwsCodepipeline.AcknowledgeJobRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.AcknowledgeJobError>`
- **Wire**: `POST /#AcknowledgeJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.AcknowledgeJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.AcknowledgeJobRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### acknowledgeThirdPartyJob

- **Signature**: `acknowledgeThirdPartyJob(request: AwsCodepipeline.AcknowledgeThirdPartyJobRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.AcknowledgeThirdPartyJobError>`
- **Wire**: `POST /#AcknowledgeThirdPartyJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.AcknowledgeThirdPartyJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.AcknowledgeThirdPartyJobRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAcknowledgeThirdPartyJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAcknowledgeThirdPartyJob` | `xAmzTargetAcknowledgeThirdPartyJobSchema` | `src/models/xamz-target-acknowledge-third-party-job.ts` |

### createCustomActionType

- **Signature**: `createCustomActionType(request: AwsCodepipeline.CreateCustomActionTypeRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.CreateCustomActionTypeError>`
- **Wire**: `POST /#CreateCustomActionType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.CreateCustomActionTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.CreateCustomActionTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCustomActionType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCustomActionType` | `xAmzTargetCreateCustomActionTypeSchema` | `src/models/xamz-target-create-custom-action-type.ts` |

### createPipeline

- **Signature**: `createPipeline(request: AwsCodepipeline.CreatePipelineRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.CreatePipelineError>`
- **Wire**: `POST /#CreatePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.CreatePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.CreatePipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePipeline` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePipeline` | `xAmzTargetCreatePipelineSchema` | `src/models/xamz-target-create-pipeline.ts` |

### deleteCustomActionType

- **Signature**: `deleteCustomActionType(request: AwsCodepipeline.DeleteCustomActionTypeRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.DeleteCustomActionTypeError>`
- **Wire**: `POST /#DeleteCustomActionType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.DeleteCustomActionTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.DeleteCustomActionTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCustomActionType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCustomActionType` | `xAmzTargetDeleteCustomActionTypeSchema` | `src/models/xamz-target-delete-custom-action-type.ts` |

### deletePipeline

- **Signature**: `deletePipeline(request: AwsCodepipeline.DeletePipelineRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.DeletePipelineError>`
- **Wire**: `POST /#DeletePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.DeletePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.DeletePipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeletePipeline` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeletePipeline` | `xAmzTargetDeletePipelineSchema` | `src/models/xamz-target-delete-pipeline.ts` |

### deleteWebhook

- **Signature**: `deleteWebhook(request: AwsCodepipeline.DeleteWebhookRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.DeleteWebhookError>`
- **Wire**: `POST /#DeleteWebhook`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.DeleteWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.DeleteWebhookRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteWebhook` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteWebhook` | `xAmzTargetDeleteWebhookSchema` | `src/models/xamz-target-delete-webhook.ts` |

### deregisterWebhookWithThirdParty

- **Signature**: `deregisterWebhookWithThirdParty(request: AwsCodepipeline.DeregisterWebhookWithThirdPartyRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.DeregisterWebhookWithThirdPartyError>`
- **Wire**: `POST /#DeregisterWebhookWithThirdParty`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.DeregisterWebhookWithThirdPartyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.DeregisterWebhookWithThirdPartyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeregisterWebhookWithThirdParty` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeregisterWebhookWithThirdParty` | `xAmzTargetDeregisterWebhookWithThirdPartySchema` | `src/models/xamz-target-deregister-webhook-with-third-party.ts` |

### disableStageTransition

- **Signature**: `disableStageTransition(request: AwsCodepipeline.DisableStageTransitionRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.DisableStageTransitionError>`
- **Wire**: `POST /#DisableStageTransition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.DisableStageTransitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.DisableStageTransitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableStageTransition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableStageTransition` | `xAmzTargetDisableStageTransitionSchema` | `src/models/xamz-target-disable-stage-transition.ts` |

### enableStageTransition

- **Signature**: `enableStageTransition(request: AwsCodepipeline.EnableStageTransitionRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.EnableStageTransitionError>`
- **Wire**: `POST /#EnableStageTransition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.EnableStageTransitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.EnableStageTransitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableStageTransition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableStageTransition` | `xAmzTargetEnableStageTransitionSchema` | `src/models/xamz-target-enable-stage-transition.ts` |

### getActionType

- **Signature**: `getActionType(request: AwsCodepipeline.GetActionTypeRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.GetActionTypeError>`
- **Wire**: `POST /#GetActionType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.GetActionTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.GetActionTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetActionType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetActionType` | `xAmzTargetGetActionTypeSchema` | `src/models/xamz-target-get-action-type.ts` |

### getJobDetails

- **Signature**: `getJobDetails(request: AwsCodepipeline.GetJobDetailsRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.GetJobDetailsError>`
- **Wire**: `POST /#GetJobDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.GetJobDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.GetJobDetailsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetJobDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetJobDetails` | `xAmzTargetGetJobDetailsSchema` | `src/models/xamz-target-get-job-details.ts` |

### getPipeline

- **Signature**: `getPipeline(request: AwsCodepipeline.GetPipelineRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.GetPipelineError>`
- **Wire**: `POST /#GetPipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.GetPipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.GetPipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPipeline` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPipeline` | `xAmzTargetGetPipelineSchema` | `src/models/xamz-target-get-pipeline.ts` |

### getPipelineExecution

- **Signature**: `getPipelineExecution(request: AwsCodepipeline.GetPipelineExecutionRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.GetPipelineExecutionError>`
- **Wire**: `POST /#GetPipelineExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.GetPipelineExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.GetPipelineExecutionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPipelineExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPipelineExecution` | `xAmzTargetGetPipelineExecutionSchema` | `src/models/xamz-target-get-pipeline-execution.ts` |

### getPipelineState

- **Signature**: `getPipelineState(request: AwsCodepipeline.GetPipelineStateRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.GetPipelineStateError>`
- **Wire**: `POST /#GetPipelineState`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.GetPipelineStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.GetPipelineStateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPipelineState` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPipelineState` | `xAmzTargetGetPipelineStateSchema` | `src/models/xamz-target-get-pipeline-state.ts` |

### getThirdPartyJobDetails

- **Signature**: `getThirdPartyJobDetails(request: AwsCodepipeline.GetThirdPartyJobDetailsRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.GetThirdPartyJobDetailsError>`
- **Wire**: `POST /#GetThirdPartyJobDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.GetThirdPartyJobDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.GetThirdPartyJobDetailsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetThirdPartyJobDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetThirdPartyJobDetails` | `xAmzTargetGetThirdPartyJobDetailsSchema` | `src/models/xamz-target-get-third-party-job-details.ts` |

### listActionExecutions

- **Signature**: `listActionExecutions(request: AwsCodepipeline.ListActionExecutionsRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.ListActionExecutionsError>`
- **Wire**: `POST /#ListActionExecutions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.ListActionExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.ListActionExecutionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListActionExecutions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListActionExecutions` | `xAmzTargetListActionExecutionsSchema` | `src/models/xamz-target-list-action-executions.ts` |

### listActionTypes

- **Signature**: `listActionTypes(request: AwsCodepipeline.ListActionTypesRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.ListActionTypesError>`
- **Wire**: `POST /#ListActionTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.ListActionTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.ListActionTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListActionTypes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListActionTypes` | `xAmzTargetListActionTypesSchema` | `src/models/xamz-target-list-action-types.ts` |

### listPipelineExecutions

- **Signature**: `listPipelineExecutions(request: AwsCodepipeline.ListPipelineExecutionsRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.ListPipelineExecutionsError>`
- **Wire**: `POST /#ListPipelineExecutions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.ListPipelineExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.ListPipelineExecutionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPipelineExecutions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPipelineExecutions` | `xAmzTargetListPipelineExecutionsSchema` | `src/models/xamz-target-list-pipeline-executions.ts` |

### listPipelines

- **Signature**: `listPipelines(request: AwsCodepipeline.ListPipelinesRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.ListPipelinesError>`
- **Wire**: `POST /#ListPipelines`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.ListPipelinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.ListPipelinesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPipelines` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPipelines` | `xAmzTargetListPipelinesSchema` | `src/models/xamz-target-list-pipelines.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: AwsCodepipeline.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.ListTagsForResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listWebhooks

- **Signature**: `listWebhooks(request: AwsCodepipeline.ListWebhooksRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.ListWebhooksError>`
- **Wire**: `POST /#ListWebhooks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.ListWebhooksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.ListWebhooksRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListWebhooks` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListWebhooks` | `xAmzTargetListWebhooksSchema` | `src/models/xamz-target-list-webhooks.ts` |

### pollForJobs

- **Signature**: `pollForJobs(request: AwsCodepipeline.PollForJobsRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.PollForJobsError>`
- **Wire**: `POST /#PollForJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.PollForJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.PollForJobsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPollForJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPollForJobs` | `xAmzTargetPollForJobsSchema` | `src/models/xamz-target-poll-for-jobs.ts` |

### pollForThirdPartyJobs

- **Signature**: `pollForThirdPartyJobs(request: AwsCodepipeline.PollForThirdPartyJobsRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.PollForThirdPartyJobsError>`
- **Wire**: `POST /#PollForThirdPartyJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.PollForThirdPartyJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.PollForThirdPartyJobsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPollForThirdPartyJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPollForThirdPartyJobs` | `xAmzTargetPollForThirdPartyJobsSchema` | `src/models/xamz-target-poll-for-third-party-jobs.ts` |

### putActionRevision

- **Signature**: `putActionRevision(request: AwsCodepipeline.PutActionRevisionRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.PutActionRevisionError>`
- **Wire**: `POST /#PutActionRevision`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.PutActionRevisionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.PutActionRevisionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutActionRevision` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutActionRevision` | `xAmzTargetPutActionRevisionSchema` | `src/models/xamz-target-put-action-revision.ts` |

### putApprovalResult

- **Signature**: `putApprovalResult(request: AwsCodepipeline.PutApprovalResultRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.PutApprovalResultError>`
- **Wire**: `POST /#PutApprovalResult`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.PutApprovalResultError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.PutApprovalResultRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutApprovalResult` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutApprovalResult` | `xAmzTargetPutApprovalResultSchema` | `src/models/xamz-target-put-approval-result.ts` |

### putJobFailureResult

- **Signature**: `putJobFailureResult(request: AwsCodepipeline.PutJobFailureResultRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.PutJobFailureResultError>`
- **Wire**: `POST /#PutJobFailureResult`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.PutJobFailureResultError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.PutJobFailureResultRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutJobFailureResult` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutJobFailureResult` | `xAmzTargetPutJobFailureResultSchema` | `src/models/xamz-target-put-job-failure-result.ts` |

### putJobSuccessResult

- **Signature**: `putJobSuccessResult(request: AwsCodepipeline.PutJobSuccessResultRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.PutJobSuccessResultError>`
- **Wire**: `POST /#PutJobSuccessResult`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.PutJobSuccessResultError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.PutJobSuccessResultRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutJobSuccessResult` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutJobSuccessResult` | `xAmzTargetPutJobSuccessResultSchema` | `src/models/xamz-target-put-job-success-result.ts` |

### putThirdPartyJobFailureResult

- **Signature**: `putThirdPartyJobFailureResult(request: AwsCodepipeline.PutThirdPartyJobFailureResultRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.PutThirdPartyJobFailureResultError>`
- **Wire**: `POST /#PutThirdPartyJobFailureResult`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.PutThirdPartyJobFailureResultError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.PutThirdPartyJobFailureResultRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutThirdPartyJobFailureResult` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutThirdPartyJobFailureResult` | `xAmzTargetPutThirdPartyJobFailureResultSchema` | `src/models/xamz-target-put-third-party-job-failure-result.ts` |

### putThirdPartyJobSuccessResult

- **Signature**: `putThirdPartyJobSuccessResult(request: AwsCodepipeline.PutThirdPartyJobSuccessResultRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.PutThirdPartyJobSuccessResultError>`
- **Wire**: `POST /#PutThirdPartyJobSuccessResult`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.PutThirdPartyJobSuccessResultError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.PutThirdPartyJobSuccessResultRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutThirdPartyJobSuccessResult` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutThirdPartyJobSuccessResult` | `xAmzTargetPutThirdPartyJobSuccessResultSchema` | `src/models/xamz-target-put-third-party-job-success-result.ts` |

### putWebhook

- **Signature**: `putWebhook(request: AwsCodepipeline.PutWebhookRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.PutWebhookError>`
- **Wire**: `POST /#PutWebhook`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.PutWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.PutWebhookRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutWebhook` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutWebhook` | `xAmzTargetPutWebhookSchema` | `src/models/xamz-target-put-webhook.ts` |

### registerWebhookWithThirdParty

- **Signature**: `registerWebhookWithThirdParty(request: AwsCodepipeline.RegisterWebhookWithThirdPartyRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.RegisterWebhookWithThirdPartyError>`
- **Wire**: `POST /#RegisterWebhookWithThirdParty`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.RegisterWebhookWithThirdPartyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.RegisterWebhookWithThirdPartyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterWebhookWithThirdParty` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterWebhookWithThirdParty` | `xAmzTargetRegisterWebhookWithThirdPartySchema` | `src/models/xamz-target-register-webhook-with-third-party.ts` |

### retryStageExecution

- **Signature**: `retryStageExecution(request: AwsCodepipeline.RetryStageExecutionRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.RetryStageExecutionError>`
- **Wire**: `POST /#RetryStageExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.RetryStageExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.RetryStageExecutionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRetryStageExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRetryStageExecution` | `xAmzTargetRetryStageExecutionSchema` | `src/models/xamz-target-retry-stage-execution.ts` |

### startPipelineExecution

- **Signature**: `startPipelineExecution(request: AwsCodepipeline.StartPipelineExecutionRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.StartPipelineExecutionError>`
- **Wire**: `POST /#StartPipelineExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.StartPipelineExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.StartPipelineExecutionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartPipelineExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartPipelineExecution` | `xAmzTargetStartPipelineExecutionSchema` | `src/models/xamz-target-start-pipeline-execution.ts` |

### stopPipelineExecution

- **Signature**: `stopPipelineExecution(request: AwsCodepipeline.StopPipelineExecutionRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.StopPipelineExecutionError>`
- **Wire**: `POST /#StopPipelineExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.StopPipelineExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.StopPipelineExecutionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopPipelineExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopPipelineExecution` | `xAmzTargetStopPipelineExecutionSchema` | `src/models/xamz-target-stop-pipeline-execution.ts` |

### tagResource

- **Signature**: `tagResource(request: AwsCodepipeline.TagResourceRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.TagResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: AwsCodepipeline.UntagResourceRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.UntagResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateActionType

- **Signature**: `updateActionType(request: AwsCodepipeline.UpdateActionTypeRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.UpdateActionTypeError>`
- **Wire**: `POST /#UpdateActionType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.UpdateActionTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.UpdateActionTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateActionType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateActionType` | `xAmzTargetUpdateActionTypeSchema` | `src/models/xamz-target-update-action-type.ts` |

### updatePipeline

- **Signature**: `updatePipeline(request: AwsCodepipeline.UpdatePipelineRequest, options?: RequestOptions): ApiPromise<undefined, AwsCodepipeline.UpdatePipelineError>`
- **Wire**: `POST /#UpdatePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `AwsCodepipeline.UpdatePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsCodepipeline.UpdatePipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePipeline` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePipeline` | `xAmzTargetUpdatePipelineSchema` | `src/models/xamz-target-update-pipeline.ts` |

