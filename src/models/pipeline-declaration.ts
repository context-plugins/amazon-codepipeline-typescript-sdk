import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { artifactStoreSchema, type ArtifactStore } from "./artifact-store.js";
import { executionModeSchema, type ExecutionMode } from "./execution-mode.js";
import {
  pipelineTriggerDeclarationSchema,
  type PipelineTriggerDeclaration,
} from "./pipeline-trigger-declaration.js";
import { pipelineTypeSchema, type PipelineType } from "./pipeline-type.js";
import {
  pipelineVariableDeclarationSchema,
  type PipelineVariableDeclaration,
} from "./pipeline-variable-declaration.js";
import { stageDeclarationSchema, type StageDeclaration } from "./stage-declaration.js";

export type PipelineDeclaration = {
  /** The name of the pipeline. */
  name: string;
  /**
   * The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no
   * actionRoleArn, or to use to assume roles for actions with an actionRoleArn.
   */
  roleArn: string;
  artifactStore?: ArtifactStore;
  /**
   * A mapping of artifactStore objects and their corresponding Amazon Web Services Regions. There
   * must be an artifact store for the pipeline Region and for each cross-region action in the
   * pipeline. You must include either artifactStore or artifactStores in your pipeline, but you
   * cannot use both. If you create a cross-region action in your pipeline, you must use
   * artifactStores.
   */
  artifactStores?: Record<string, ArtifactStore>;
  /** The stage in which to perform the action. */
  stages: StageDeclaration[];
  /**
   * The version number of the pipeline. A new pipeline always has a version number of 1. This
   * number is incremented when a pipeline is updated.
   */
  version?: number;
  /**
   * The method that the pipeline will use to handle multiple executions. The default mode is
   * SUPERSEDED.
   */
  executionMode?: ExecutionMode;
  /**
   * CodePipeline provides the following pipeline types, which differ in characteristics and price,
   * so that you can tailor your pipeline features and cost to the needs of your applications. V1
   * type pipelines have a JSON structure that contains standard pipeline, stage, and action-level
   * parameters. V2 type pipelines have the same structure as a V1 type, along with additional
   * parameters for release safety and trigger configuration. Including V2 parameters, such as
   * triggers on Git tags, in the pipeline JSON when creating or updating a pipeline will result in
   * the pipeline having the V2 type of pipeline
   */
  pipelineType?: PipelineType;
  /**
   * A list that defines the pipeline variables for a pipeline resource. Variable names can have
   * alphanumeric and underscore characters, and the values must match [A-Za-z0-9@\-_]+.
   */
  variables?: PipelineVariableDeclaration[];
  /**
   * The trigger configuration specifying a type of event, such as Git tags, that starts the
   * pipeline. When a trigger configuration is specified, default change detection for repository
   * and branch commits is disabled.
   */
  triggers?: PipelineTriggerDeclaration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineDeclarationSchema: Schema<PipelineDeclaration> = s.object<PipelineDeclaration>(
  {
    name: s.string(),
    roleArn: s.string(),
    artifactStore: s.optional(s.lazy(() => artifactStoreSchema)),
    artifactStores: s.optional(
      s.record(
        s.string(),
        s.lazy(() => artifactStoreSchema),
      ),
    ),
    stages: s.array(s.lazy(() => stageDeclarationSchema)),
    version: s.optional(s.int()),
    executionMode: s.optional(s.lazy(() => executionModeSchema)),
    pipelineType: s.optional(s.lazy(() => pipelineTypeSchema)),
    variables: s.optional(s.array(s.lazy(() => pipelineVariableDeclarationSchema))),
    triggers: s.optional(s.array(s.lazy(() => pipelineTriggerDeclarationSchema))),
  },
  { additionalProperties: s.json() },
);
