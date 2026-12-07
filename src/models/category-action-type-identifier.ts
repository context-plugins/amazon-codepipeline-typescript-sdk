import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines what kind of action can be taken in the stage, one of the following: Source Build Test
 * Deploy Approval Invoke
 */
export const CategoryActionTypeIdentifier = {
  Source: "Source",
  Build: "Build",
  Deploy: "Deploy",
  Test: "Test",
  Invoke: "Invoke",
  Approval: "Approval",
  Compute: "Compute",
} as const;
export type CategoryActionTypeIdentifier =
  | (typeof CategoryActionTypeIdentifier)[keyof typeof CategoryActionTypeIdentifier]
  | (string & {});

export const categoryActionTypeIdentifierSchema: EnumSchema<CategoryActionTypeIdentifier> =
  s.enumOf<CategoryActionTypeIdentifier>(CategoryActionTypeIdentifier);
