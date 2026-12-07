import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deployTargetEventContextSchema,
  type DeployTargetEventContext,
} from "./deploy-target-event-context.js";

export type DeployTargetEvent = {
  /** The name of the event for the deploy action. */
  name?: string;
  /** The status of the event for the deploy action. */
  status?: string;
  /** The start time for the event for the deploy action. */
  startTime?: Date;
  /** The end time for the event for the deploy action. */
  endTime?: Date;
  context?: DeployTargetEventContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deployTargetEventSchema: Schema<DeployTargetEvent> = s.object<DeployTargetEvent>(
  {
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    context: s.optional(s.lazy(() => deployTargetEventContextSchema)),
  },
  { additionalProperties: s.json() },
);
