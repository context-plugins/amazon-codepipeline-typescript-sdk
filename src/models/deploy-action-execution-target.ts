import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deployTargetEventSchema, type DeployTargetEvent } from "./deploy-target-event.js";

export type DeployActionExecutionTarget = {
  /** The ID of the target for the deploy action. */
  targetId?: string;
  /** The type of target for the deploy action. */
  targetType?: string;
  /** The status of the deploy action. */
  status?: string;
  /** The start time for the deploy action. */
  startTime?: Date;
  /** The end time for the deploy action. */
  endTime?: Date;
  /** The lifecycle events for the deploy action. */
  events?: DeployTargetEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deployActionExecutionTargetSchema: Schema<DeployActionExecutionTarget> =
  s.object<DeployActionExecutionTarget>(
    {
      targetId: s.optional(s.string()),
      targetType: s.optional(s.string()),
      status: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      events: s.optional(s.array(s.lazy(() => deployTargetEventSchema))),
    },
    { additionalProperties: s.json() },
  );
