import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeDeclarationSchema, type ActionTypeDeclaration } from "./action-type-declaration.js";

export type UpdateActionTypeInput = {
  actionType: ActionTypeDeclaration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateActionTypeInputSchema: Schema<UpdateActionTypeInput> = s.object<UpdateActionTypeInput>(
  {
    actionType: actionTypeDeclarationSchema,
  },
  { additionalProperties: s.json() },
);
