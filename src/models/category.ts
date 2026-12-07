import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A category defines what kind of action can be taken in the stage, and constrains the provider
 * type for the action. Valid categories are limited to one of the following values. Source Build
 * Test Deploy Invoke Approval Compute
 */
export const Category = {
  Source: "Source",
  Build: "Build",
  Deploy: "Deploy",
  Test: "Test",
  Invoke: "Invoke",
  Approval: "Approval",
  Compute: "Compute",
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);
