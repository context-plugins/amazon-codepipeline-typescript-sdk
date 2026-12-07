import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines what kind of action can be taken in the stage. The following are the valid values: Source
 * Build Test Deploy Approval Invoke Compute
 */
export const CategoryGetActionTypeInput = {
  Source: "Source",
  Build: "Build",
  Deploy: "Deploy",
  Test: "Test",
  Invoke: "Invoke",
  Approval: "Approval",
  Compute: "Compute",
} as const;
export type CategoryGetActionTypeInput =
  | (typeof CategoryGetActionTypeInput)[keyof typeof CategoryGetActionTypeInput]
  | (string & {});

export const categoryGetActionTypeInputSchema: EnumSchema<CategoryGetActionTypeInput> =
  s.enumOf<CategoryGetActionTypeInput>(CategoryGetActionTypeInput);
