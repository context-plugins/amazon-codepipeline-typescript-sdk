import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineVariableSchema, type PipelineVariable } from "./pipeline-variable.js";
import { sourceRevisionOverrideSchema, type SourceRevisionOverride } from "./source-revision-override.js";

export type StartPipelineExecutionInput = {
  /** The name of the pipeline to start. */
  name: string;
  /**
   * A list that overrides pipeline variables for a pipeline execution that's being started.
   * Variable names must match [A-Za-z0-9@\-_]+, and the values can be anything except an empty
   * string.
   */
  variables?: PipelineVariable[];
  /** The system-generated unique ID used to identify a unique execution request. */
  clientRequestToken?: string;
  /**
   * A list that allows you to specify, or override, the source revision for a pipeline execution
   * that's being started. A source revision is the version with all the changes to your application
   * code, or source artifact, for the pipeline execution.
   */
  sourceRevisions?: SourceRevisionOverride[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startPipelineExecutionInputSchema: Schema<StartPipelineExecutionInput> =
  s.object<StartPipelineExecutionInput>(
    {
      name: s.string(),
      variables: s.optional(s.array(s.lazy(() => pipelineVariableSchema))),
      clientRequestToken: s.optional(s.string()),
      sourceRevisions: s.optional(s.array(s.lazy(() => sourceRevisionOverrideSchema))),
    },
    { additionalProperties: s.json() },
  );
