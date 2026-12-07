import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";

export type TargetFilter = {
  /** The name on which to filter. */
  name?: Name;
  /** The values on which to filter. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetFilterSchema: Schema<TargetFilter> = s.object<TargetFilter>(
  {
    name: s.optional(s.lazy(() => nameSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
