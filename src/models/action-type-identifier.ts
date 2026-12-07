import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoryActionTypeIdentifierSchema,
  type CategoryActionTypeIdentifier,
} from "./category-action-type-identifier.js";

export type ActionTypeIdentifier = {
  /**
   * Defines what kind of action can be taken in the stage, one of the following: Source Build Test
   * Deploy Approval Invoke
   */
  category: CategoryActionTypeIdentifier;
  /** The creator of the action type being called: AWS or ThirdParty. */
  owner: string;
  /**
   * The provider of the action type being called. The provider name is supplied when the action
   * type is created.
   */
  provider: string;
  /** A string that describes the action type version. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTypeIdentifierSchema: Schema<ActionTypeIdentifier> = s.object<ActionTypeIdentifier>(
  {
    category: categoryActionTypeIdentifierSchema,
    owner: s.string(),
    provider: s.string(),
    version: s.string(),
  },
  { additionalProperties: s.json() },
);
