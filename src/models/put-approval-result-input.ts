import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalResultSchema, type ApprovalResult } from "./approval-result.js";

export type PutApprovalResultInput = {
  /** The name of the pipeline that contains the action. */
  pipelineName: string;
  /** The name of the stage that contains the action. */
  stageName: string;
  /** The name of the action for which approval is requested. */
  actionName: string;
  result: ApprovalResult;
  /**
   * The system-generated token used to identify a unique approval request. The token for each open
   * approval request can be obtained using the GetPipelineState action. It is used to validate that
   * the approval request corresponding to this token is still valid. For a pipeline where the
   * execution mode is set to PARALLEL, the token required to approve/reject an approval request as
   * detailed above is not available. Instead, use the externalExecutionId in the response output
   * from the ListActionExecutions action as the token in the approval request.
   */
  token: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putApprovalResultInputSchema: Schema<PutApprovalResultInput> = s.object<PutApprovalResultInput>(
  {
    pipelineName: s.string(),
    stageName: s.string(),
    actionName: s.string(),
    result: approvalResultSchema,
    token: s.string(),
  },
  { additionalProperties: s.json() },
);
