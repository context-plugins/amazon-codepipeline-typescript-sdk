import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeIdSchema, type ActionTypeId } from "./action-type-id.js";

export type PollForJobsInput = {
  actionTypeId: ActionTypeId;
  /** The maximum number of jobs to return in a poll for jobs call. */
  maxBatchSize?: number;
  /**
   * A map of property names and values. For an action type with no queryable properties, this value
   * must be null or an empty map. For an action type with a queryable property, you must supply
   * that property as a key in the map. Only jobs whose action configuration matches the mapped
   * value are returned.
   */
  queryParam?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pollForJobsInputSchema: Schema<PollForJobsInput> = s.object<PollForJobsInput>(
  {
    actionTypeId: actionTypeIdSchema,
    maxBatchSize: s.optional(s.int()),
    queryParam: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
