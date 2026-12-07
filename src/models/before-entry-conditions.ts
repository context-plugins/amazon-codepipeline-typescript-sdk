import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";

export type BeforeEntryConditions = {
  /** The conditions that are configured as entry conditions. */
  conditions: Condition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const beforeEntryConditionsSchema: Schema<BeforeEntryConditions> = s.object<BeforeEntryConditions>(
  {
    conditions: s.array(s.lazy(() => conditionSchema)),
  },
  { additionalProperties: s.json() },
);
