import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the job worker has received the specified job. */
export const Status = {
  Created: "Created",
  Queued: "Queued",
  Dispatched: "Dispatched",
  InProgress: "InProgress",
  TimedOut: "TimedOut",
  Succeeded: "Succeeded",
  Failed: "Failed",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
