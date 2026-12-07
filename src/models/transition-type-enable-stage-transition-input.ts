import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether artifacts are allowed to enter the stage and be processed by the actions in
 * that stage (inbound) or whether already processed artifacts are allowed to transition to the next
 * stage (outbound).
 */
export const TransitionTypeEnableStageTransitionInput = {
  Inbound: "Inbound",
  Outbound: "Outbound",
} as const;
export type TransitionTypeEnableStageTransitionInput =
  | (typeof TransitionTypeEnableStageTransitionInput)[keyof typeof TransitionTypeEnableStageTransitionInput]
  | (string & {});

export const transitionTypeEnableStageTransitionInputSchema: EnumSchema<TransitionTypeEnableStageTransitionInput> =
  s.enumOf<TransitionTypeEnableStageTransitionInput>(TransitionTypeEnableStageTransitionInput);
