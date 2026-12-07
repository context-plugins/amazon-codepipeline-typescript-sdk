import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeDeclarationSchema, type ActionTypeDeclaration } from "./action-type-declaration.js";

export type GetActionTypeOutput = {
  actionType?: ActionTypeDeclaration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getActionTypeOutputSchema: Schema<GetActionTypeOutput> = s.object<GetActionTypeOutput>(
  {
    actionType: s.optional(s.lazy(() => actionTypeDeclarationSchema)),
  },
  { additionalProperties: s.json() },
);
