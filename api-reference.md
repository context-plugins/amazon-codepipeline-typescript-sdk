# Reference

> Source: [AmazonCodepipelineClient](src/client.ts)

## AwsCodepipeline

> Source: [AwsCodepipeline](src/resources/aws-codepipeline.ts)

<details>
<summary><code>acknowledgeJob(request: AwsCodepipeline.AcknowledgeJobRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.AcknowledgeJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specified job and whether that job has been received by the job worker. Used for custom actions only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.acknowledgeJob({ xAmzTarget: XAmzTarget.CodePipeline20150709AcknowledgeJob });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.AcknowledgeJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .acknowledgeJob({ xAmzTarget: XAmzTarget.CodePipeline20150709AcknowledgeJob })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.acknowledgeJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.AcknowledgeJobError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.acknowledgeJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.AcknowledgeJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>acknowledgeThirdPartyJob(request: AwsCodepipeline.AcknowledgeThirdPartyJobRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.AcknowledgeThirdPartyJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms a job worker has received the specified job. Used for partner actions only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.acknowledgeThirdPartyJob({
    xAmzTarget: XAmzTargetAcknowledgeThirdPartyJob.CodePipeline20150709AcknowledgeThirdPartyJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.AcknowledgeThirdPartyJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .acknowledgeThirdPartyJob({
    xAmzTarget: XAmzTargetAcknowledgeThirdPartyJob.CodePipeline20150709AcknowledgeThirdPartyJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAcknowledgeThirdPartyJob](src/models/xamz-target-acknowledge-third-party-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.acknowledgeThirdPartyJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.AcknowledgeThirdPartyJobError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.acknowledgeThirdPartyJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.AcknowledgeThirdPartyJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCustomActionType(request: AwsCodepipeline.CreateCustomActionTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.CreateCustomActionTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new custom action that can be used in all pipelines associated with the Amazon Web Services account. Only used for custom actions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.createCustomActionType({
    xAmzTarget: XAmzTargetCreateCustomActionType.CodePipeline20150709CreateCustomActionType,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.CreateCustomActionTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .createCustomActionType({
    xAmzTarget: XAmzTargetCreateCustomActionType.CodePipeline20150709CreateCustomActionType,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCustomActionType](src/models/xamz-target-create-custom-action-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.createCustomActionType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.CreateCustomActionTypeError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.createCustomActionType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.CreateCustomActionTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPipeline(request: AwsCodepipeline.CreatePipelineRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.CreatePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a pipeline. In the pipeline structure, you must include either artifactStore or artifactStores in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use artifactStores.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.createPipeline({
    xAmzTarget: XAmzTargetCreatePipeline.CodePipeline20150709CreatePipeline,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.CreatePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .createPipeline({ xAmzTarget: XAmzTargetCreatePipeline.CodePipeline20150709CreatePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreatePipeline](src/models/xamz-target-create-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.createPipeline(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.CreatePipelineError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.createPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.CreatePipelineError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCustomActionType(request: AwsCodepipeline.DeleteCustomActionTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.DeleteCustomActionTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Marks a custom action as deleted. PollForJobs for the custom action fails after the action is marked for deletion. Used for custom actions only. To re-create a custom action after it has been deleted you must use a string in the version field that has never been used before. This string can be an incremented version number, for example. To restore a deleted custom action, use a JSON file that is identical to the deleted action, including the original string in the version field.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.deleteCustomActionType({
    xAmzTarget: XAmzTargetDeleteCustomActionType.CodePipeline20150709DeleteCustomActionType,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.DeleteCustomActionTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .deleteCustomActionType({
    xAmzTarget: XAmzTargetDeleteCustomActionType.CodePipeline20150709DeleteCustomActionType,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCustomActionType](src/models/xamz-target-delete-custom-action-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.deleteCustomActionType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.DeleteCustomActionTypeError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.deleteCustomActionType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.DeleteCustomActionTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePipeline(request: AwsCodepipeline.DeletePipelineRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.DeletePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.deletePipeline({
    xAmzTarget: XAmzTargetDeletePipeline.CodePipeline20150709DeletePipeline,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.DeletePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .deletePipeline({ xAmzTarget: XAmzTargetDeletePipeline.CodePipeline20150709DeletePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeletePipeline](src/models/xamz-target-delete-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.deletePipeline(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.DeletePipelineError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.deletePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.DeletePipelineError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWebhook(request: AwsCodepipeline.DeleteWebhookRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.DeleteWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a previously created webhook by name. Deleting the webhook stops CodePipeline from starting a pipeline every time an external event occurs. The API returns successfully when trying to delete a webhook that is already deleted. If a deleted webhook is re-created by calling PutWebhook with the same name, it will have a different URL.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.deleteWebhook({
    xAmzTarget: XAmzTargetDeleteWebhook.CodePipeline20150709DeleteWebhook,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.DeleteWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .deleteWebhook({ xAmzTarget: XAmzTargetDeleteWebhook.CodePipeline20150709DeleteWebhook })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteWebhook](src/models/xamz-target-delete-webhook.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.deleteWebhook(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.DeleteWebhookError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.deleteWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.DeleteWebhookError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deregisterWebhookWithThirdParty(request: AwsCodepipeline.DeregisterWebhookWithThirdPartyRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.DeregisterWebhookWithThirdPartyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the connection between the webhook that was created by CodePipeline and the external tool with events to be detected. Currently supported only for webhooks that target an action type of GitHub.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.deregisterWebhookWithThirdParty({
    xAmzTarget: XAmzTargetDeregisterWebhookWithThirdParty.CodePipeline20150709DeregisterWebhookWithThirdParty,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.DeregisterWebhookWithThirdPartyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .deregisterWebhookWithThirdParty({
    xAmzTarget: XAmzTargetDeregisterWebhookWithThirdParty.CodePipeline20150709DeregisterWebhookWithThirdParty,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeregisterWebhookWithThirdParty](src/models/xamz-target-deregister-webhook-with-third-party.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.deregisterWebhookWithThirdParty(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.DeregisterWebhookWithThirdPartyError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.deregisterWebhookWithThirdParty(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.DeregisterWebhookWithThirdPartyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableStageTransition(request: AwsCodepipeline.DisableStageTransitionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.DisableStageTransitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Prevents artifacts in a pipeline from transitioning to the next stage in the pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.disableStageTransition({
    xAmzTarget: XAmzTargetDisableStageTransition.CodePipeline20150709DisableStageTransition,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.DisableStageTransitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .disableStageTransition({
    xAmzTarget: XAmzTargetDisableStageTransition.CodePipeline20150709DisableStageTransition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableStageTransition](src/models/xamz-target-disable-stage-transition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.disableStageTransition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.DisableStageTransitionError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.disableStageTransition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.DisableStageTransitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableStageTransition(request: AwsCodepipeline.EnableStageTransitionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.EnableStageTransitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables artifacts in a pipeline to transition to a stage in a pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.enableStageTransition({
    xAmzTarget: XAmzTargetEnableStageTransition.CodePipeline20150709EnableStageTransition,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.EnableStageTransitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .enableStageTransition({
    xAmzTarget: XAmzTargetEnableStageTransition.CodePipeline20150709EnableStageTransition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableStageTransition](src/models/xamz-target-enable-stage-transition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.enableStageTransition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.EnableStageTransitionError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.enableStageTransition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.EnableStageTransitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getActionType(request: AwsCodepipeline.GetActionTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.GetActionTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about an action type created for an external provider, where the action is to be used by customers of the external provider. The action can be created with any supported integration model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.getActionType({
    xAmzTarget: XAmzTargetGetActionType.CodePipeline20150709GetActionType,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.GetActionTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .getActionType({ xAmzTarget: XAmzTargetGetActionType.CodePipeline20150709GetActionType })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetActionType](src/models/xamz-target-get-action-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.getActionType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.GetActionTypeError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.getActionType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.GetActionTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJobDetails(request: AwsCodepipeline.GetJobDetailsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.GetJobDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a job. Used for custom actions only. When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts. This API also returns any secret values defined for the action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.getJobDetails({
    xAmzTarget: XAmzTargetGetJobDetails.CodePipeline20150709GetJobDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.GetJobDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .getJobDetails({ xAmzTarget: XAmzTargetGetJobDetails.CodePipeline20150709GetJobDetails })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetJobDetails](src/models/xamz-target-get-job-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.getJobDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.GetJobDetailsError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.getJobDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.GetJobDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPipeline(request: AwsCodepipeline.GetPipelineRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.GetPipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the metadata, structure, stages, and actions of a pipeline. Can be used to return the entire structure of a pipeline in JSON format, which can then be modified and used to update the pipeline structure with UpdatePipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.getPipeline({
    xAmzTarget: XAmzTargetGetPipeline.CodePipeline20150709GetPipeline,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.GetPipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .getPipeline({ xAmzTarget: XAmzTargetGetPipeline.CodePipeline20150709GetPipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPipeline](src/models/xamz-target-get-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.getPipeline(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.GetPipelineError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.getPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.GetPipelineError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPipelineExecution(request: AwsCodepipeline.GetPipelineExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.GetPipelineExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about an execution of a pipeline, including details about artifacts, the pipeline execution ID, and the name, version, and status of the pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.getPipelineExecution({
    xAmzTarget: XAmzTargetGetPipelineExecution.CodePipeline20150709GetPipelineExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.GetPipelineExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .getPipelineExecution({
    xAmzTarget: XAmzTargetGetPipelineExecution.CodePipeline20150709GetPipelineExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPipelineExecution](src/models/xamz-target-get-pipeline-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.getPipelineExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.GetPipelineExecutionError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.getPipelineExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.GetPipelineExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPipelineState(request: AwsCodepipeline.GetPipelineStateRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.GetPipelineStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the state of a pipeline, including the stages and actions. Values returned in the revisionId and revisionUrl fields indicate the source revision information, such as the commit ID, for the current state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.getPipelineState({
    xAmzTarget: XAmzTargetGetPipelineState.CodePipeline20150709GetPipelineState,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.GetPipelineStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .getPipelineState({ xAmzTarget: XAmzTargetGetPipelineState.CodePipeline20150709GetPipelineState })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPipelineState](src/models/xamz-target-get-pipeline-state.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.getPipelineState(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.GetPipelineStateError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.getPipelineState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.GetPipelineStateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getThirdPartyJobDetails(request: AwsCodepipeline.GetThirdPartyJobDetailsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.GetThirdPartyJobDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Requests the details of a job for a third party action. Used for partner actions only. When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts. This API also returns any secret values defined for the action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.getThirdPartyJobDetails({
    xAmzTarget: XAmzTargetGetThirdPartyJobDetails.CodePipeline20150709GetThirdPartyJobDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.GetThirdPartyJobDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .getThirdPartyJobDetails({
    xAmzTarget: XAmzTargetGetThirdPartyJobDetails.CodePipeline20150709GetThirdPartyJobDetails,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetThirdPartyJobDetails](src/models/xamz-target-get-third-party-job-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.getThirdPartyJobDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.GetThirdPartyJobDetailsError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.getThirdPartyJobDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.GetThirdPartyJobDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listActionExecutions(request: AwsCodepipeline.ListActionExecutionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.ListActionExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the action executions that have occurred in a pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.listActionExecutions({
    xAmzTarget: XAmzTargetListActionExecutions.CodePipeline20150709ListActionExecutions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.ListActionExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .listActionExecutions({
    xAmzTarget: XAmzTargetListActionExecutions.CodePipeline20150709ListActionExecutions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListActionExecutions](src/models/xamz-target-list-action-executions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.listActionExecutions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.ListActionExecutionsError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.listActionExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.ListActionExecutionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listActionTypes(request: AwsCodepipeline.ListActionTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.ListActionTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a summary of all CodePipeline action types associated with your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.listActionTypes({
    xAmzTarget: XAmzTargetListActionTypes.CodePipeline20150709ListActionTypes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.ListActionTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .listActionTypes({ xAmzTarget: XAmzTargetListActionTypes.CodePipeline20150709ListActionTypes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListActionTypes](src/models/xamz-target-list-action-types.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.listActionTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.ListActionTypesError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.listActionTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.ListActionTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPipelineExecutions(request: AwsCodepipeline.ListPipelineExecutionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.ListPipelineExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a summary of the most recent executions for a pipeline. When applying the filter for pipeline executions that have succeeded in the stage, the operation returns all executions in the current pipeline version beginning on February 1, 2024.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.listPipelineExecutions({
    xAmzTarget: XAmzTargetListPipelineExecutions.CodePipeline20150709ListPipelineExecutions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.ListPipelineExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .listPipelineExecutions({
    xAmzTarget: XAmzTargetListPipelineExecutions.CodePipeline20150709ListPipelineExecutions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPipelineExecutions](src/models/xamz-target-list-pipeline-executions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.listPipelineExecutions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.ListPipelineExecutionsError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.listPipelineExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.ListPipelineExecutionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPipelines(request: AwsCodepipeline.ListPipelinesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.ListPipelinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a summary of all of the pipelines associated with your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.listPipelines({
    xAmzTarget: XAmzTargetListPipelines.CodePipeline20150709ListPipelines,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.ListPipelinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .listPipelines({ xAmzTarget: XAmzTargetListPipelines.CodePipeline20150709ListPipelines })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPipelines](src/models/xamz-target-list-pipelines.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.listPipelines(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.ListPipelinesError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.listPipelines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.ListPipelinesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AwsCodepipeline.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the set of key-value pairs (metadata) that are used to manage the resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.CodePipeline20150709ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .listTagsForResource({ xAmzTarget: XAmzTargetListTagsForResource.CodePipeline20150709ListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.ListTagsForResourceError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebhooks(request: AwsCodepipeline.ListWebhooksRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.ListWebhooksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a listing of all the webhooks in this Amazon Web Services Region for this account. The output lists all webhooks and includes the webhook URL and ARN and the configuration for each webhook. If a secret token was provided, it will be redacted in the response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.listWebhooks({
    xAmzTarget: XAmzTargetListWebhooks.CodePipeline20150709ListWebhooks,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.ListWebhooksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .listWebhooks({ xAmzTarget: XAmzTargetListWebhooks.CodePipeline20150709ListWebhooks })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListWebhooks](src/models/xamz-target-list-webhooks.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.listWebhooks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.ListWebhooksError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.listWebhooks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.ListWebhooksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pollForJobs(request: AwsCodepipeline.PollForJobsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.PollForJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about any jobs for CodePipeline to act on. PollForJobs is valid only for action types with "Custom" in the owner field. If the action type contains AWS or ThirdParty in the owner field, the PollForJobs action returns an error. When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts. This API also returns any secret values defined for the action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.pollForJobs({
    xAmzTarget: XAmzTargetPollForJobs.CodePipeline20150709PollForJobs,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.PollForJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .pollForJobs({ xAmzTarget: XAmzTargetPollForJobs.CodePipeline20150709PollForJobs })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPollForJobs](src/models/xamz-target-poll-for-jobs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.pollForJobs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.PollForJobsError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.pollForJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.PollForJobsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pollForThirdPartyJobs(request: AwsCodepipeline.PollForThirdPartyJobsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.PollForThirdPartyJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Determines whether there are any third party jobs for a job worker to act on. Used for partner actions only. When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.pollForThirdPartyJobs({
    xAmzTarget: XAmzTargetPollForThirdPartyJobs.CodePipeline20150709PollForThirdPartyJobs,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.PollForThirdPartyJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .pollForThirdPartyJobs({
    xAmzTarget: XAmzTargetPollForThirdPartyJobs.CodePipeline20150709PollForThirdPartyJobs,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPollForThirdPartyJobs](src/models/xamz-target-poll-for-third-party-jobs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.pollForThirdPartyJobs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.PollForThirdPartyJobsError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.pollForThirdPartyJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.PollForThirdPartyJobsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putActionRevision(request: AwsCodepipeline.PutActionRevisionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.PutActionRevisionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides information to CodePipeline about new revisions to a source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.putActionRevision({
    xAmzTarget: XAmzTargetPutActionRevision.CodePipeline20150709PutActionRevision,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.PutActionRevisionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .putActionRevision({ xAmzTarget: XAmzTargetPutActionRevision.CodePipeline20150709PutActionRevision })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutActionRevision](src/models/xamz-target-put-action-revision.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.putActionRevision(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.PutActionRevisionError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.putActionRevision(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.PutActionRevisionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putApprovalResult(request: AwsCodepipeline.PutApprovalResultRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.PutApprovalResultError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the response to a manual approval request to CodePipeline. Valid responses include Approved and Rejected.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.putApprovalResult({
    xAmzTarget: XAmzTargetPutApprovalResult.CodePipeline20150709PutApprovalResult,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.PutApprovalResultError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .putApprovalResult({ xAmzTarget: XAmzTargetPutApprovalResult.CodePipeline20150709PutApprovalResult })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutApprovalResult](src/models/xamz-target-put-approval-result.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.putApprovalResult(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.PutApprovalResultError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.putApprovalResult(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.PutApprovalResultError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putJobFailureResult(request: AwsCodepipeline.PutJobFailureResultRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.PutJobFailureResultError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents the failure of a job as returned to the pipeline by a job worker. Used for custom actions only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.putJobFailureResult({
    xAmzTarget: XAmzTargetPutJobFailureResult.CodePipeline20150709PutJobFailureResult,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.PutJobFailureResultError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .putJobFailureResult({ xAmzTarget: XAmzTargetPutJobFailureResult.CodePipeline20150709PutJobFailureResult })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutJobFailureResult](src/models/xamz-target-put-job-failure-result.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.putJobFailureResult(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.PutJobFailureResultError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.putJobFailureResult(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.PutJobFailureResultError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putJobSuccessResult(request: AwsCodepipeline.PutJobSuccessResultRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.PutJobSuccessResultError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents the success of a job as returned to the pipeline by a job worker. Used for custom actions only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.putJobSuccessResult({
    xAmzTarget: XAmzTargetPutJobSuccessResult.CodePipeline20150709PutJobSuccessResult,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.PutJobSuccessResultError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .putJobSuccessResult({ xAmzTarget: XAmzTargetPutJobSuccessResult.CodePipeline20150709PutJobSuccessResult })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutJobSuccessResult](src/models/xamz-target-put-job-success-result.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.putJobSuccessResult(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.PutJobSuccessResultError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.putJobSuccessResult(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.PutJobSuccessResultError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putThirdPartyJobFailureResult(request: AwsCodepipeline.PutThirdPartyJobFailureResultRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.PutThirdPartyJobFailureResultError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents the failure of a third party job as returned to the pipeline by a job worker. Used for partner actions only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.putThirdPartyJobFailureResult({
    xAmzTarget: XAmzTargetPutThirdPartyJobFailureResult.CodePipeline20150709PutThirdPartyJobFailureResult,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.PutThirdPartyJobFailureResultError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .putThirdPartyJobFailureResult({
    xAmzTarget: XAmzTargetPutThirdPartyJobFailureResult.CodePipeline20150709PutThirdPartyJobFailureResult,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutThirdPartyJobFailureResult](src/models/xamz-target-put-third-party-job-failure-result.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.putThirdPartyJobFailureResult(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.PutThirdPartyJobFailureResultError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.putThirdPartyJobFailureResult(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.PutThirdPartyJobFailureResultError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putThirdPartyJobSuccessResult(request: AwsCodepipeline.PutThirdPartyJobSuccessResultRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.PutThirdPartyJobSuccessResultError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents the success of a third party job as returned to the pipeline by a job worker. Used for partner actions only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.putThirdPartyJobSuccessResult({
    xAmzTarget: XAmzTargetPutThirdPartyJobSuccessResult.CodePipeline20150709PutThirdPartyJobSuccessResult,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.PutThirdPartyJobSuccessResultError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .putThirdPartyJobSuccessResult({
    xAmzTarget: XAmzTargetPutThirdPartyJobSuccessResult.CodePipeline20150709PutThirdPartyJobSuccessResult,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutThirdPartyJobSuccessResult](src/models/xamz-target-put-third-party-job-success-result.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.putThirdPartyJobSuccessResult(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.PutThirdPartyJobSuccessResultError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.putThirdPartyJobSuccessResult(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.PutThirdPartyJobSuccessResultError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putWebhook(request: AwsCodepipeline.PutWebhookRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.PutWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Defines a webhook and returns a unique webhook URL generated by CodePipeline. This URL can be supplied to third party source hosting providers to call every time there's a code change. When CodePipeline receives a POST request on this URL, the pipeline defined in the webhook is started as long as the POST request satisfied the authentication and filtering requirements supplied when defining the webhook. RegisterWebhookWithThirdParty and DeregisterWebhookWithThirdParty APIs can be used to automatically configure supported third parties to call the generated webhook URL. When creating CodePipeline webhooks, do not use your own credentials or reuse the same secret token across multiple webhooks. For optimal security, generate a unique secret token for each webhook you create. The secret token is an arbitrary string that you provide, which GitHub uses to compute and sign the webhook payloads sent to CodePipeline, for protecting the integrity and authenticity of the webhook payloads. Using your own credentials or reusing the same token across multiple webhooks can lead to security vulnerabilities. If a secret token was provided, it will be redacted in the response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.putWebhook({
    xAmzTarget: XAmzTargetPutWebhook.CodePipeline20150709PutWebhook,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.PutWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .putWebhook({ xAmzTarget: XAmzTargetPutWebhook.CodePipeline20150709PutWebhook })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutWebhook](src/models/xamz-target-put-webhook.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.putWebhook(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.PutWebhookError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.putWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.PutWebhookError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerWebhookWithThirdParty(request: AwsCodepipeline.RegisterWebhookWithThirdPartyRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.RegisterWebhookWithThirdPartyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Configures a connection between the webhook that was created and the external tool with events to be detected.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.registerWebhookWithThirdParty({
    xAmzTarget: XAmzTargetRegisterWebhookWithThirdParty.CodePipeline20150709RegisterWebhookWithThirdParty,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.RegisterWebhookWithThirdPartyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .registerWebhookWithThirdParty({
    xAmzTarget: XAmzTargetRegisterWebhookWithThirdParty.CodePipeline20150709RegisterWebhookWithThirdParty,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterWebhookWithThirdParty](src/models/xamz-target-register-webhook-with-third-party.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.registerWebhookWithThirdParty(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.RegisterWebhookWithThirdPartyError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.registerWebhookWithThirdParty(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.RegisterWebhookWithThirdPartyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retryStageExecution(request: AwsCodepipeline.RetryStageExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.RetryStageExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can retry a stage that has failed without having to run a pipeline again from the beginning. You do this by either retrying the failed actions in a stage or by retrying all actions in the stage starting from the first action in the stage. When you retry the failed actions in a stage, all actions that are still in progress continue working, and failed actions are triggered again. When you retry a failed stage from the first action in the stage, the stage cannot have any actions in progress. Before a stage can be retried, it must either have all actions failed or some actions failed and some succeeded.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.retryStageExecution({
    xAmzTarget: XAmzTargetRetryStageExecution.CodePipeline20150709RetryStageExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.RetryStageExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .retryStageExecution({ xAmzTarget: XAmzTargetRetryStageExecution.CodePipeline20150709RetryStageExecution })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRetryStageExecution](src/models/xamz-target-retry-stage-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.retryStageExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.RetryStageExecutionError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.retryStageExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.RetryStageExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startPipelineExecution(request: AwsCodepipeline.StartPipelineExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.StartPipelineExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the specified pipeline. Specifically, it begins processing the latest commit to the source location specified as part of the pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.startPipelineExecution({
    xAmzTarget: XAmzTargetStartPipelineExecution.CodePipeline20150709StartPipelineExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.StartPipelineExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .startPipelineExecution({
    xAmzTarget: XAmzTargetStartPipelineExecution.CodePipeline20150709StartPipelineExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartPipelineExecution](src/models/xamz-target-start-pipeline-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.startPipelineExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.StartPipelineExecutionError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.startPipelineExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.StartPipelineExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopPipelineExecution(request: AwsCodepipeline.StopPipelineExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.StopPipelineExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the specified pipeline execution. You choose to either stop the pipeline execution by completing in-progress actions without starting subsequent actions, or by abandoning in-progress actions. While completing or abandoning in-progress actions, the pipeline execution is in a Stopping state. After all in-progress actions are completed or abandoned, the pipeline execution is in a Stopped state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.stopPipelineExecution({
    xAmzTarget: XAmzTargetStopPipelineExecution.CodePipeline20150709StopPipelineExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.StopPipelineExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .stopPipelineExecution({
    xAmzTarget: XAmzTargetStopPipelineExecution.CodePipeline20150709StopPipelineExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopPipelineExecution](src/models/xamz-target-stop-pipeline-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.stopPipelineExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.StopPipelineExecutionError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.stopPipelineExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.StopPipelineExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: AwsCodepipeline.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.tagResource({
    xAmzTarget: XAmzTargetTagResource.CodePipeline20150709TagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .tagResource({ xAmzTarget: XAmzTargetTagResource.CodePipeline20150709TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.TagResourceError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: AwsCodepipeline.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from an Amazon Web Services resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.untagResource({
    xAmzTarget: XAmzTargetUntagResource.CodePipeline20150709UntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.CodePipeline20150709UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.UntagResourceError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateActionType(request: AwsCodepipeline.UpdateActionTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.UpdateActionTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an action type that was created with any supported integration model, where the action type is to be used by customers of the action type provider. Use a JSON file with the action definition and UpdateActionType to provide the full structure.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.updateActionType({
    xAmzTarget: XAmzTargetUpdateActionType.CodePipeline20150709UpdateActionType,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.UpdateActionTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .updateActionType({ xAmzTarget: XAmzTargetUpdateActionType.CodePipeline20150709UpdateActionType })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateActionType](src/models/xamz-target-update-action-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.updateActionType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.UpdateActionTypeError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.updateActionType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.UpdateActionTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePipeline(request: AwsCodepipeline.UpdatePipelineRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsCodepipeline.UpdatePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a specified pipeline with edits or changes to its structure. Use a JSON file with the pipeline structure and UpdatePipeline to provide the full structure of the pipeline. Updating the pipeline increases the version number of the pipeline by 1.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsCodepipeline.updatePipeline({
    xAmzTarget: XAmzTargetUpdatePipeline.CodePipeline20150709UpdatePipeline,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsCodepipeline.UpdatePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsCodepipeline
  .updatePipeline({ xAmzTarget: XAmzTargetUpdatePipeline.CodePipeline20150709UpdatePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePipeline](src/models/xamz-target-update-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsCodepipeline.updatePipeline(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsCodepipeline.UpdatePipelineError](src/resources/aws-codepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsCodepipeline.updatePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsCodepipeline.UpdatePipelineError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Executions

> Source: [Executions](src/resources/executions.ts)

<details>
<summary><code>getPipelineExecution2(request: Executions.GetPipelineExecution2Request, options?: RequestOptions): ApiPromise&lt;undefined, Executions.GetPipelineExecution2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about an execution of a pipeline, including details about artifacts, the pipeline execution ID, and the name, version, and status of the pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.executions.getPipelineExecution2({
    xAmzTarget: XAmzTargetGetPipelineExecution.CodePipeline20150709GetPipelineExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type Executions.GetPipelineExecution2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.executions
  .getPipelineExecution2({
    xAmzTarget: XAmzTargetGetPipelineExecution.CodePipeline20150709GetPipelineExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPipelineExecution](src/models/xamz-target-get-pipeline-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.executions.getPipelineExecution2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Executions.GetPipelineExecution2Error](src/resources/executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.executions.getPipelineExecution2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Executions.GetPipelineExecution2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startPipelineExecution2(request: Executions.StartPipelineExecution2Request, options?: RequestOptions): ApiPromise&lt;undefined, Executions.StartPipelineExecution2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the specified pipeline. Specifically, it begins processing the latest commit to the source location specified as part of the pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.executions.startPipelineExecution2({
    xAmzTarget: XAmzTargetStartPipelineExecution.CodePipeline20150709StartPipelineExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type Executions.StartPipelineExecution2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.executions
  .startPipelineExecution2({
    xAmzTarget: XAmzTargetStartPipelineExecution.CodePipeline20150709StartPipelineExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartPipelineExecution](src/models/xamz-target-start-pipeline-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.executions.startPipelineExecution2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Executions.StartPipelineExecution2Error](src/resources/executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.executions.startPipelineExecution2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Executions.StartPipelineExecution2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>acknowledgeJob2(request: Operations.AcknowledgeJob2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AcknowledgeJob2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specified job and whether that job has been received by the job worker. Used for custom actions only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.acknowledgeJob2({ xAmzTarget: XAmzTarget.CodePipeline20150709AcknowledgeJob });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AcknowledgeJob2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .acknowledgeJob2({ xAmzTarget: XAmzTarget.CodePipeline20150709AcknowledgeJob })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.acknowledgeJob2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AcknowledgeJob2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.acknowledgeJob2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AcknowledgeJob2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>acknowledgeThirdPartyJob2(request: Operations.AcknowledgeThirdPartyJob2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AcknowledgeThirdPartyJob2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms a job worker has received the specified job. Used for partner actions only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.acknowledgeThirdPartyJob2({
    xAmzTarget: XAmzTargetAcknowledgeThirdPartyJob.CodePipeline20150709AcknowledgeThirdPartyJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AcknowledgeThirdPartyJob2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .acknowledgeThirdPartyJob2({
    xAmzTarget: XAmzTargetAcknowledgeThirdPartyJob.CodePipeline20150709AcknowledgeThirdPartyJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAcknowledgeThirdPartyJob](src/models/xamz-target-acknowledge-third-party-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.acknowledgeThirdPartyJob2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AcknowledgeThirdPartyJob2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.acknowledgeThirdPartyJob2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AcknowledgeThirdPartyJob2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDeployActionExecutionTargets(request: Operations.ListDeployActionExecutionTargetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListDeployActionExecutionTargetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the targets for the deploy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listDeployActionExecutionTargets({
    xAmzTarget:
      XAmzTargetListDeployActionExecutionTargets.CodePipeline20150709ListDeployActionExecutionTargets,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListDeployActionExecutionTargetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listDeployActionExecutionTargets({
    xAmzTarget:
      XAmzTargetListDeployActionExecutionTargets.CodePipeline20150709ListDeployActionExecutionTargets,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDeployActionExecutionTargets](src/models/xamz-target-list-deploy-action-execution-targets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listDeployActionExecutionTargets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListDeployActionExecutionTargetsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listDeployActionExecutionTargets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListDeployActionExecutionTargetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRuleExecutions(request: Operations.ListRuleExecutionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListRuleExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the rule executions that have occurred in a pipeline configured for conditions with rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listRuleExecutions({
    xAmzTarget: XAmzTargetListRuleExecutions.CodePipeline20150709ListRuleExecutions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRuleExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRuleExecutions({ xAmzTarget: XAmzTargetListRuleExecutions.CodePipeline20150709ListRuleExecutions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRuleExecutions](src/models/xamz-target-list-rule-executions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRuleExecutions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListRuleExecutionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRuleExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListRuleExecutionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRuleTypes(request: Operations.ListRuleTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListRuleTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the rules for the condition. For more information about conditions, see Stage conditions and How do stage conditions work?.For more information about rules, see the CodePipeline rule reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listRuleTypes({
    xAmzTarget: XAmzTargetListRuleTypes.CodePipeline20150709ListRuleTypes,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRuleTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRuleTypes({ xAmzTarget: XAmzTargetListRuleTypes.CodePipeline20150709ListRuleTypes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRuleTypes](src/models/xamz-target-list-rule-types.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRuleTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListRuleTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRuleTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListRuleTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>overrideStageCondition(request: Operations.OverrideStageConditionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.OverrideStageConditionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Used to override a stage condition. For more information about conditions, see Stage conditions and How do stage conditions work?.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.overrideStageCondition({
    xAmzTarget: XAmzTargetOverrideStageCondition.CodePipeline20150709OverrideStageCondition,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.OverrideStageConditionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .overrideStageCondition({
    xAmzTarget: XAmzTargetOverrideStageCondition.CodePipeline20150709OverrideStageCondition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetOverrideStageCondition](src/models/xamz-target-override-stage-condition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.overrideStageCondition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.OverrideStageConditionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.overrideStageCondition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.OverrideStageConditionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pollForJobs2(request: Operations.PollForJobs2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PollForJobs2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about any jobs for CodePipeline to act on. PollForJobs is valid only for action types with "Custom" in the owner field. If the action type contains AWS or ThirdParty in the owner field, the PollForJobs action returns an error. When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts. This API also returns any secret values defined for the action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.pollForJobs2({ xAmzTarget: XAmzTargetPollForJobs.CodePipeline20150709PollForJobs });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PollForJobs2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .pollForJobs2({ xAmzTarget: XAmzTargetPollForJobs.CodePipeline20150709PollForJobs })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPollForJobs](src/models/xamz-target-poll-for-jobs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.pollForJobs2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PollForJobs2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.pollForJobs2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PollForJobs2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pollForThirdPartyJobs2(request: Operations.PollForThirdPartyJobs2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PollForThirdPartyJobs2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Determines whether there are any third party jobs for a job worker to act on. Used for partner actions only. When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.pollForThirdPartyJobs2({
    xAmzTarget: XAmzTargetPollForThirdPartyJobs.CodePipeline20150709PollForThirdPartyJobs,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PollForThirdPartyJobs2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .pollForThirdPartyJobs2({
    xAmzTarget: XAmzTargetPollForThirdPartyJobs.CodePipeline20150709PollForThirdPartyJobs,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPollForThirdPartyJobs](src/models/xamz-target-poll-for-third-party-jobs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.pollForThirdPartyJobs2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PollForThirdPartyJobs2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.pollForThirdPartyJobs2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PollForThirdPartyJobs2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retryStageExecution2(request: Operations.RetryStageExecution2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RetryStageExecution2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can retry a stage that has failed without having to run a pipeline again from the beginning. You do this by either retrying the failed actions in a stage or by retrying all actions in the stage starting from the first action in the stage. When you retry the failed actions in a stage, all actions that are still in progress continue working, and failed actions are triggered again. When you retry a failed stage from the first action in the stage, the stage cannot have any actions in progress. Before a stage can be retried, it must either have all actions failed or some actions failed and some succeeded.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.retryStageExecution2({
    xAmzTarget: XAmzTargetRetryStageExecution.CodePipeline20150709RetryStageExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RetryStageExecution2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .retryStageExecution2({ xAmzTarget: XAmzTargetRetryStageExecution.CodePipeline20150709RetryStageExecution })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRetryStageExecution](src/models/xamz-target-retry-stage-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.retryStageExecution2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RetryStageExecution2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.retryStageExecution2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RetryStageExecution2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rollbackStage(request: Operations.RollbackStageRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RollbackStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rolls back a stage execution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.rollbackStage({
    xAmzTarget: XAmzTargetRollbackStage.CodePipeline20150709RollbackStage,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RollbackStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rollbackStage({ xAmzTarget: XAmzTargetRollbackStage.CodePipeline20150709RollbackStage })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRollbackStage](src/models/xamz-target-rollback-stage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rollbackStage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RollbackStageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rollbackStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RollbackStageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Pipelines

> Source: [Pipelines](src/resources/pipelines.ts)

<details>
<summary><code>createPipeline2(request: Pipelines.CreatePipeline2Request, options?: RequestOptions): ApiPromise&lt;undefined, Pipelines.CreatePipeline2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a pipeline. In the pipeline structure, you must include either artifactStore or artifactStores in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use artifactStores.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelines.createPipeline2({
    xAmzTarget: XAmzTargetCreatePipeline.CodePipeline20150709CreatePipeline,
  });
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.CreatePipeline2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .createPipeline2({ xAmzTarget: XAmzTargetCreatePipeline.CodePipeline20150709CreatePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreatePipeline](src/models/xamz-target-create-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.createPipeline2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Pipelines.CreatePipeline2Error](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.createPipeline2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Pipelines.CreatePipeline2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePipeline2(request: Pipelines.DeletePipeline2Request, options?: RequestOptions): ApiPromise&lt;undefined, Pipelines.DeletePipeline2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelines.deletePipeline2({
    xAmzTarget: XAmzTargetDeletePipeline.CodePipeline20150709DeletePipeline,
  });
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.DeletePipeline2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .deletePipeline2({ xAmzTarget: XAmzTargetDeletePipeline.CodePipeline20150709DeletePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeletePipeline](src/models/xamz-target-delete-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.deletePipeline2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Pipelines.DeletePipeline2Error](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.deletePipeline2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Pipelines.DeletePipeline2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPipeline2(request: Pipelines.GetPipeline2Request, options?: RequestOptions): ApiPromise&lt;undefined, Pipelines.GetPipeline2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the metadata, structure, stages, and actions of a pipeline. Can be used to return the entire structure of a pipeline in JSON format, which can then be modified and used to update the pipeline structure with UpdatePipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelines.getPipeline2({ xAmzTarget: XAmzTargetGetPipeline.CodePipeline20150709GetPipeline });
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.GetPipeline2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .getPipeline2({ xAmzTarget: XAmzTargetGetPipeline.CodePipeline20150709GetPipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPipeline](src/models/xamz-target-get-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.getPipeline2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Pipelines.GetPipeline2Error](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.getPipeline2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Pipelines.GetPipeline2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPipelines2(request: Pipelines.ListPipelines2Request, options?: RequestOptions): ApiPromise&lt;undefined, Pipelines.ListPipelines2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a summary of all of the pipelines associated with your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelines.listPipelines2({
    xAmzTarget: XAmzTargetListPipelines.CodePipeline20150709ListPipelines,
  });
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.ListPipelines2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .listPipelines2({ xAmzTarget: XAmzTargetListPipelines.CodePipeline20150709ListPipelines })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPipelines](src/models/xamz-target-list-pipelines.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.listPipelines2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Pipelines.ListPipelines2Error](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.listPipelines2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Pipelines.ListPipelines2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePipeline2(request: Pipelines.UpdatePipeline2Request, options?: RequestOptions): ApiPromise&lt;undefined, Pipelines.UpdatePipeline2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a specified pipeline with edits or changes to its structure. Use a JSON file with the pipeline structure and UpdatePipeline to provide the full structure of the pipeline. Updating the pipeline increases the version number of the pipeline by 1.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelines.updatePipeline2({
    xAmzTarget: XAmzTargetUpdatePipeline.CodePipeline20150709UpdatePipeline,
  });
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.UpdatePipeline2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .updatePipeline2({ xAmzTarget: XAmzTargetUpdatePipeline.CodePipeline20150709UpdatePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePipeline](src/models/xamz-target-update-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.updatePipeline2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Pipelines.UpdatePipeline2Error](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.updatePipeline2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Pipelines.UpdatePipeline2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodepipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

