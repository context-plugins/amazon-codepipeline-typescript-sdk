import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type AcknowledgeJobOutput = {
  /** Whether the job worker has received the specified job. */
  status?: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acknowledgeJobOutputSchema: Schema<AcknowledgeJobOutput> = s.object<AcknowledgeJobOutput>(
  {
    status: s.optional(s.lazy(() => statusSchema)),
  },
  { additionalProperties: s.json() },
);
