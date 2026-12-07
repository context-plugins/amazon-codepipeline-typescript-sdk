import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionExecutionSchema, type ActionExecution } from "./action-execution.js";
import { actionRevisionSchema, type ActionRevision } from "./action-revision.js";

export type ActionState = {
  /** The name of the action. */
  actionName?: string;
  currentRevision?: ActionRevision;
  latestExecution?: ActionExecution;
  /**
   * A URL link for more information about the state of the action, such as a deployment group
   * details page.
   */
  entityUrl?: string;
  /** A URL link for more information about the revision, such as a commit details page. */
  revisionUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionStateSchema: Schema<ActionState> = s.object<ActionState>(
  {
    actionName: s.optional(s.string()),
    currentRevision: s.optional(s.lazy(() => actionRevisionSchema)),
    latestExecution: s.optional(s.lazy(() => actionExecutionSchema)),
    entityUrl: s.optional(s.string()),
    revisionUrl: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
