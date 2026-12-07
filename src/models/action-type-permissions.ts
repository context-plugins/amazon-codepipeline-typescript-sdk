import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionTypePermissions = {
  /**
   * A list of Amazon Web Services account IDs with access to use the action type in their
   * pipelines.
   */
  allowedAccounts: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTypePermissionsSchema: Schema<ActionTypePermissions> = s.object<ActionTypePermissions>(
  {
    allowedAccounts: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
