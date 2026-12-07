import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deployActionExecutionTargetSchema,
  type DeployActionExecutionTarget,
} from "./deploy-action-execution-target.js";

export type ListDeployActionExecutionTargetsOutput = {
  /** The targets for the deploy action. */
  targets?: DeployActionExecutionTarget[];
  /**
   * An identifier that was returned from the previous list action types call, which can be used to
   * return the next set of action types in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDeployActionExecutionTargetsOutputSchema: Schema<ListDeployActionExecutionTargetsOutput> =
  s.object<ListDeployActionExecutionTargetsOutput>(
    {
      targets: s.optional(s.array(s.lazy(() => deployActionExecutionTargetSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
