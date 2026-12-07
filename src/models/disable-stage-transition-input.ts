import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transitionTypeSchema, type TransitionType } from "./transition-type.js";

export type DisableStageTransitionInput = {
  /**
   * The name of the pipeline in which you want to disable the flow of artifacts from one stage to
   * another.
   */
  pipelineName: string;
  /**
   * The name of the stage where you want to disable the inbound or outbound transition of
   * artifacts.
   */
  stageName: string;
  /**
   * Specifies whether artifacts are prevented from transitioning into the stage and being processed
   * by the actions in that stage (inbound), or prevented from transitioning from the stage after
   * they have been processed by the actions in that stage (outbound).
   */
  transitionType: TransitionType;
  /**
   * The reason given to the user that a stage is disabled, such as waiting for manual approval or
   * manual tests. This message is displayed in the pipeline console UI.
   */
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableStageTransitionInputSchema: Schema<DisableStageTransitionInput> =
  s.object<DisableStageTransitionInput>(
    {
      pipelineName: s.string(),
      stageName: s.string(),
      transitionType: transitionTypeSchema,
      reason: s.string(),
    },
    { additionalProperties: s.json() },
  );
