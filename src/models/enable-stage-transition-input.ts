import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitionTypeEnableStageTransitionInputSchema,
  type TransitionTypeEnableStageTransitionInput,
} from "./transition-type-enable-stage-transition-input.js";

export type EnableStageTransitionInput = {
  /**
   * The name of the pipeline in which you want to enable the flow of artifacts from one stage to
   * another.
   */
  pipelineName: string;
  /**
   * The name of the stage where you want to enable the transition of artifacts, either into the
   * stage (inbound) or from that stage to the next stage (outbound).
   */
  stageName: string;
  /**
   * Specifies whether artifacts are allowed to enter the stage and be processed by the actions in
   * that stage (inbound) or whether already processed artifacts are allowed to transition to the
   * next stage (outbound).
   */
  transitionType: TransitionTypeEnableStageTransitionInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableStageTransitionInputSchema: Schema<EnableStageTransitionInput> =
  s.object<EnableStageTransitionInput>(
    {
      pipelineName: s.string(),
      stageName: s.string(),
      transitionType: transitionTypeEnableStageTransitionInputSchema,
    },
    { additionalProperties: s.json() },
  );
