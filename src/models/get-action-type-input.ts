import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoryGetActionTypeInputSchema,
  type CategoryGetActionTypeInput,
} from "./category-get-action-type-input.js";

export type GetActionTypeInput = {
  /**
   * Defines what kind of action can be taken in the stage. The following are the valid values:
   * Source Build Test Deploy Approval Invoke Compute
   */
  category: CategoryGetActionTypeInput;
  /**
   * The creator of an action type that was created with any supported integration model. There are
   * two valid values: AWS and ThirdParty.
   */
  owner: string;
  /**
   * The provider of the action type being called. The provider name is specified when the action
   * type is created.
   */
  provider: string;
  /** A string that describes the action type version. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getActionTypeInputSchema: Schema<GetActionTypeInput> = s.object<GetActionTypeInput>(
  {
    category: categoryGetActionTypeInputSchema,
    owner: s.string(),
    provider: s.string(),
    version: s.string(),
  },
  { additionalProperties: s.json() },
);
