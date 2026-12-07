import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionRevisionSchema, type ActionRevision } from "./action-revision.js";

export type PutActionRevisionInput = {
  /** The name of the pipeline that starts processing the revision to the source. */
  pipelineName: string;
  /** The name of the stage that contains the action that acts on the revision. */
  stageName: string;
  /** The name of the action that processes the revision. */
  actionName: string;
  actionRevision: ActionRevision;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putActionRevisionInputSchema: Schema<PutActionRevisionInput> = s.object<PutActionRevisionInput>(
  {
    pipelineName: s.string(),
    stageName: s.string(),
    actionName: s.string(),
    actionRevision: actionRevisionSchema,
  },
  { additionalProperties: s.json() },
);
