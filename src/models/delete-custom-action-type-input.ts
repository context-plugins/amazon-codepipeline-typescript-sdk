import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoryDeleteCustomActionTypeInputSchema,
  type CategoryDeleteCustomActionTypeInput,
} from "./category-delete-custom-action-type-input.js";

export type DeleteCustomActionTypeInput = {
  /** The category of the custom action that you want to delete, such as source or deploy. */
  category: CategoryDeleteCustomActionTypeInput;
  /** The provider of the service used in the custom action, such as CodeDeploy. */
  provider: string;
  /** The version of the custom action to delete. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCustomActionTypeInputSchema: Schema<DeleteCustomActionTypeInput> =
  s.object<DeleteCustomActionTypeInput>(
    {
      category: categoryDeleteCustomActionTypeInputSchema,
      provider: s.string(),
      version: s.string(),
    },
    { additionalProperties: s.json() },
  );
