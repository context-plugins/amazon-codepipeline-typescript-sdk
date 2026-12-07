import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionOwnerFilterSchema, type ActionOwnerFilter } from "./action-owner-filter.js";

export type ListActionTypesInput = {
  /** Filters the list of action types to those created by a specified entity. */
  actionOwnerFilter?: ActionOwnerFilter;
  /**
   * An identifier that was returned from the previous list action types call, which can be used to
   * return the next set of action types in the list.
   */
  nextToken?: string;
  /** The Region to filter on for the list of action types. */
  regionFilter?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listActionTypesInputSchema: Schema<ListActionTypesInput> = s.object<ListActionTypesInput>(
  {
    actionOwnerFilter: s.optional(s.lazy(() => actionOwnerFilterSchema)),
    nextToken: s.optional(s.string()),
    regionFilter: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
