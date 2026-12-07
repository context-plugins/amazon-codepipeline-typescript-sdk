import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionTypeSchema, type ConditionType } from "./condition-type.js";

export type OverrideStageConditionInput = {
  /** The name of the pipeline with the stage that will override the condition. */
  pipelineName: string;
  /** The name of the stage for the override. */
  stageName: string;
  /** The ID of the pipeline execution for the override. */
  pipelineExecutionId: string;
  /**
   * The type of condition to override for the stage, such as entry conditions, failure conditions,
   * or success conditions.
   */
  conditionType: ConditionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const overrideStageConditionInputSchema: Schema<OverrideStageConditionInput> =
  s.object<OverrideStageConditionInput>(
    {
      pipelineName: s.string(),
      stageName: s.string(),
      pipelineExecutionId: s.string(),
      conditionType: conditionTypeSchema,
    },
    { additionalProperties: s.json() },
  );
