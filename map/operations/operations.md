<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 10 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codepipeline`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acknowledgeJob2

- **Signature**: `acknowledgeJob2(request: Operations.AcknowledgeJob2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AcknowledgeJob2Error>`
- **Wire**: `POST /#AcknowledgeJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Operations.AcknowledgeJob2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AcknowledgeJob2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### acknowledgeThirdPartyJob2

- **Signature**: `acknowledgeThirdPartyJob2(request: Operations.AcknowledgeThirdPartyJob2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AcknowledgeThirdPartyJob2Error>`
- **Wire**: `POST /#AcknowledgeThirdPartyJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Operations.AcknowledgeThirdPartyJob2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AcknowledgeThirdPartyJob2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAcknowledgeThirdPartyJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAcknowledgeThirdPartyJob` | `xAmzTargetAcknowledgeThirdPartyJobSchema` | `src/models/xamz-target-acknowledge-third-party-job.ts` |

### listDeployActionExecutionTargets

- **Signature**: `listDeployActionExecutionTargets(request: Operations.ListDeployActionExecutionTargetsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListDeployActionExecutionTargetsError>`
- **Wire**: `POST /#ListDeployActionExecutionTargets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Operations.ListDeployActionExecutionTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListDeployActionExecutionTargetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDeployActionExecutionTargets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDeployActionExecutionTargets` | `xAmzTargetListDeployActionExecutionTargetsSchema` | `src/models/xamz-target-list-deploy-action-execution-targets.ts` |

### listRuleExecutions

- **Signature**: `listRuleExecutions(request: Operations.ListRuleExecutionsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListRuleExecutionsError>`
- **Wire**: `POST /#ListRuleExecutions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Operations.ListRuleExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRuleExecutionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRuleExecutions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRuleExecutions` | `xAmzTargetListRuleExecutionsSchema` | `src/models/xamz-target-list-rule-executions.ts` |

### listRuleTypes

- **Signature**: `listRuleTypes(request: Operations.ListRuleTypesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListRuleTypesError>`
- **Wire**: `POST /#ListRuleTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Operations.ListRuleTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRuleTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRuleTypes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRuleTypes` | `xAmzTargetListRuleTypesSchema` | `src/models/xamz-target-list-rule-types.ts` |

### overrideStageCondition

- **Signature**: `overrideStageCondition(request: Operations.OverrideStageConditionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.OverrideStageConditionError>`
- **Wire**: `POST /#OverrideStageCondition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Operations.OverrideStageConditionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.OverrideStageConditionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetOverrideStageCondition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetOverrideStageCondition` | `xAmzTargetOverrideStageConditionSchema` | `src/models/xamz-target-override-stage-condition.ts` |

### pollForJobs2

- **Signature**: `pollForJobs2(request: Operations.PollForJobs2Request, options?: RequestOptions): ApiPromise<undefined, Operations.PollForJobs2Error>`
- **Wire**: `POST /#PollForJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Operations.PollForJobs2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PollForJobs2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPollForJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPollForJobs` | `xAmzTargetPollForJobsSchema` | `src/models/xamz-target-poll-for-jobs.ts` |

### pollForThirdPartyJobs2

- **Signature**: `pollForThirdPartyJobs2(request: Operations.PollForThirdPartyJobs2Request, options?: RequestOptions): ApiPromise<undefined, Operations.PollForThirdPartyJobs2Error>`
- **Wire**: `POST /#PollForThirdPartyJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Operations.PollForThirdPartyJobs2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PollForThirdPartyJobs2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPollForThirdPartyJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPollForThirdPartyJobs` | `xAmzTargetPollForThirdPartyJobsSchema` | `src/models/xamz-target-poll-for-third-party-jobs.ts` |

### retryStageExecution2

- **Signature**: `retryStageExecution2(request: Operations.RetryStageExecution2Request, options?: RequestOptions): ApiPromise<undefined, Operations.RetryStageExecution2Error>`
- **Wire**: `POST /#RetryStageExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Operations.RetryStageExecution2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RetryStageExecution2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRetryStageExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRetryStageExecution` | `xAmzTargetRetryStageExecutionSchema` | `src/models/xamz-target-retry-stage-execution.ts` |

### rollbackStage

- **Signature**: `rollbackStage(request: Operations.RollbackStageRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RollbackStageError>`
- **Wire**: `POST /#RollbackStage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodepipelineError` with `kind: "api"`, an instance of `Operations.RollbackStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RollbackStageRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRollbackStage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRollbackStage` | `xAmzTargetRollbackStageSchema` | `src/models/xamz-target-rollback-stage.ts` |

