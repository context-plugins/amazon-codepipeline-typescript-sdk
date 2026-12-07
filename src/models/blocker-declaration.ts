import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BlockerDeclaration = {
  /** Reserved for future use. */
  name: string;
  /** Reserved for future use. @default "Schedule" */
  type?: "Schedule";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockerDeclarationSchema: Schema<BlockerDeclaration> = s.object<BlockerDeclaration>(
  {
    name: s.string(),
    type: s.defaulted(s.literal("Schedule"), "Schedule"),
  },
  { additionalProperties: s.json() },
);
