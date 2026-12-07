import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeployTargetEventContext = {
  /** The command ID for the event for the deploy action. */
  ssmCommandId?: string;
  /** The context message for the event for the deploy action. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deployTargetEventContextSchema: Schema<DeployTargetEventContext> =
  s.object<DeployTargetEventContext>(
    {
      ssmCommandId: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
