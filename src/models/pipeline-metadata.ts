import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipelineMetadata = {
  /** The Amazon Resource Name (ARN) of the pipeline. */
  pipelineArn?: string;
  /** The date and time the pipeline was created, in timestamp format. */
  created?: Date;
  /** The date and time the pipeline was last updated, in timestamp format. */
  updated?: Date;
  /**
   * The date and time that polling for source changes (periodic checks) was stopped for the
   * pipeline, in timestamp format. Pipelines that are inactive for longer than 30 days will have
   * polling disabled for the pipeline. For more information, see pollingDisabledAt in the pipeline
   * structure reference. For the steps to migrate your pipeline from polling to event-based change
   * detection, see Migrate polling pipelines to use event-based change detection. You can migrate
   * (update) a polling pipeline to use event-based change detection. For example, for a pipeline
   * with a CodeCommit source, we recommend you
   */
  pollingDisabledAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineMetadataSchema: Schema<PipelineMetadata> = s.object<PipelineMetadata>(
  {
    pipelineArn: s.optional(s.string()),
    created: s.optional(s.dateTime()),
    updated: s.optional(s.dateTime()),
    pollingDisabledAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
