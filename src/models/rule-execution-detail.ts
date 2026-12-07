import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleExecutionInputSchema, type RuleExecutionInput } from "./rule-execution-input.js";
import { ruleExecutionOutputSchema, type RuleExecutionOutput } from "./rule-execution-output.js";
import {
  statusRuleExecutionDetailSchema,
  type StatusRuleExecutionDetail,
} from "./status-rule-execution-detail.js";

export type RuleExecutionDetail = {
  /**
   * The ID of the pipeline execution in the stage where the rule was run. Use the GetPipelineState
   * action to retrieve the current pipelineExecutionId of the stage.
   */
  pipelineExecutionId?: string;
  /** The ID of the run for the rule. */
  ruleExecutionId?: string;
  /** The version number of the pipeline with the stage where the rule was run. */
  pipelineVersion?: number;
  /** The name of the stage where the rule was run. */
  stageName?: string;
  /** The name of the rule that was run in the stage. */
  ruleName?: string;
  /** The start time of the rule execution. */
  startTime?: Date;
  /** The date and time of the last change to the rule execution, in timestamp format. */
  lastUpdateTime?: Date;
  /** The ARN of the user who changed the rule execution details. */
  updatedBy?: string;
  /** The status of the rule execution. Status categories are InProgress, Succeeded, and Failed. */
  status?: StatusRuleExecutionDetail;
  input?: RuleExecutionInput;
  output?: RuleExecutionOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleExecutionDetailSchema: Schema<RuleExecutionDetail> = s.object<RuleExecutionDetail>(
  {
    pipelineExecutionId: s.optional(s.string()),
    ruleExecutionId: s.optional(s.string()),
    pipelineVersion: s.optional(s.int()),
    stageName: s.optional(s.string()),
    ruleName: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    lastUpdateTime: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusRuleExecutionDetailSchema)),
    input: s.optional(s.lazy(() => ruleExecutionInputSchema)),
    output: s.optional(s.lazy(() => ruleExecutionOutputSchema)),
  },
  { additionalProperties: s.json() },
);
