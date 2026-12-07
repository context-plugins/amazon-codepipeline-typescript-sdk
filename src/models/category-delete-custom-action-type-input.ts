import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The category of the custom action that you want to delete, such as source or deploy. */
export const CategoryDeleteCustomActionTypeInput = {
  Source: "Source",
  Build: "Build",
  Deploy: "Deploy",
  Test: "Test",
  Invoke: "Invoke",
  Approval: "Approval",
  Compute: "Compute",
} as const;
export type CategoryDeleteCustomActionTypeInput =
  | (typeof CategoryDeleteCustomActionTypeInput)[keyof typeof CategoryDeleteCustomActionTypeInput]
  | (string & {});

export const categoryDeleteCustomActionTypeInputSchema: EnumSchema<CategoryDeleteCustomActionTypeInput> =
  s.enumOf<CategoryDeleteCustomActionTypeInput>(CategoryDeleteCustomActionTypeInput);
