import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filters the list of action types to those created by a specified entity. */
export const ActionOwnerFilter = {
  Aws: "AWS",
  ThirdParty: "ThirdParty",
  Custom: "Custom",
} as const;
export type ActionOwnerFilter = (typeof ActionOwnerFilter)[keyof typeof ActionOwnerFilter] | (string & {});

export const actionOwnerFilterSchema: EnumSchema<ActionOwnerFilter> =
  s.enumOf<ActionOwnerFilter>(ActionOwnerFilter);
