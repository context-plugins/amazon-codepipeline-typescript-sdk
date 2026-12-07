import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeSchema, type ActionType } from "./action-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateCustomActionTypeOutput = {
  actionType: ActionType;
  /** Specifies the tags applied to the custom action. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCustomActionTypeOutputSchema: Schema<CreateCustomActionTypeOutput> =
  s.object<CreateCustomActionTypeOutput>(
    {
      actionType: actionTypeSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
