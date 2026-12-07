import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The category of the custom action, such as a build action or a test action. */
export const CategoryCreateCustomActionTypeInput = {
  Source: "Source",
  Build: "Build",
  Deploy: "Deploy",
  Test: "Test",
  Invoke: "Invoke",
  Approval: "Approval",
  Compute: "Compute",
} as const;
export type CategoryCreateCustomActionTypeInput =
  | (typeof CategoryCreateCustomActionTypeInput)[keyof typeof CategoryCreateCustomActionTypeInput]
  | (string & {});

export const categoryCreateCustomActionTypeInputSchema: EnumSchema<CategoryCreateCustomActionTypeInput> =
  s.enumOf<CategoryCreateCustomActionTypeInput>(CategoryCreateCustomActionTypeInput);
