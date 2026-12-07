import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";

export type SuccessConditions = {
  /** The conditions that are success conditions. */
  conditions: Condition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successConditionsSchema: Schema<SuccessConditions> = s.object<SuccessConditions>(
  {
    conditions: s.array(s.lazy(() => conditionSchema)),
  },
  { additionalProperties: s.json() },
);
