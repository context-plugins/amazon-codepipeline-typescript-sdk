import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionContextSchema, type ActionContext } from "./action-context.js";
import { stageContextSchema, type StageContext } from "./stage-context.js";

export type PipelineContext = {
  /**
   * The name of the pipeline. This is a user-specified value. Pipeline names must be unique across
   * all pipeline names under an Amazon Web Services account.
   */
  pipelineName?: string;
  stage?: StageContext;
  action?: ActionContext;
  /** The Amazon Resource Name (ARN) of the pipeline. */
  pipelineArn?: string;
  /** The execution ID of the pipeline. */
  pipelineExecutionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineContextSchema: Schema<PipelineContext> = s.object<PipelineContext>(
  {
    pipelineName: s.optional(s.string()),
    stage: s.optional(s.lazy(() => stageContextSchema)),
    action: s.optional(s.lazy(() => actionContextSchema)),
    pipelineArn: s.optional(s.string()),
    pipelineExecutionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
