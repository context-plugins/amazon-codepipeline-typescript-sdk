import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether artifacts are prevented from transitioning into the stage and being processed
 * by the actions in that stage (inbound), or prevented from transitioning from the stage after they
 * have been processed by the actions in that stage (outbound).
 */
export const TransitionType = {
  Inbound: "Inbound",
  Outbound: "Outbound",
} as const;
export type TransitionType = (typeof TransitionType)[keyof typeof TransitionType] | (string & {});

export const transitionTypeSchema: EnumSchema<TransitionType> = s.enumOf<TransitionType>(TransitionType);
