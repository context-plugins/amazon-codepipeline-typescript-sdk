import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StageContext = {
  /** The name of the stage. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageContextSchema: Schema<StageContext> = s.object<StageContext>(
  {
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
