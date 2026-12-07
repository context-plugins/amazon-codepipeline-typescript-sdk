import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeSchema, type ActionType } from "./action-type.js";

export type ListActionTypesOutput = {
  /** Provides details of the action types. */
  actionTypes: ActionType[];
  /**
   * If the amount of returned information is significantly large, an identifier is also returned.
   * It can be used in a subsequent list action types call to return the next set of action types in
   * the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listActionTypesOutputSchema: Schema<ListActionTypesOutput> = s.object<ListActionTypesOutput>(
  {
    actionTypes: s.array(s.lazy(() => actionTypeSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
