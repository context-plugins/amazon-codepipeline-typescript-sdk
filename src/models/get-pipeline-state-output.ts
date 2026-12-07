import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageStateSchema, type StageState } from "./stage-state.js";

export type GetPipelineStateOutput = {
  /** The name of the pipeline for which you want to get the state. */
  pipelineName?: string;
  /**
   * The version number of the pipeline. A newly created pipeline is always assigned a version
   * number of 1.
   */
  pipelineVersion?: number;
  /**
   * A list of the pipeline stage output information, including stage name, state, most recent run
   * details, whether the stage is disabled, and other data.
   */
  stageStates?: StageState[];
  /** The date and time the pipeline was created, in timestamp format. */
  created?: Date;
  /** The date and time the pipeline was last updated, in timestamp format. */
  updated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPipelineStateOutputSchema: Schema<GetPipelineStateOutput> = s.object<GetPipelineStateOutput>(
  {
    pipelineName: s.optional(s.string()),
    pipelineVersion: s.optional(s.int()),
    stageStates: s.optional(s.array(s.lazy(() => stageStateSchema))),
    created: s.optional(s.dateTime()),
    updated: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
