import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputArtifact = {
  /**
   * The name of the artifact to be worked on (for example, "My App"). Artifacts are the files that
   * are worked on by actions in the pipeline. See the action configuration for each action for
   * details about artifact parameters. For example, the S3 source action input artifact is a file
   * name (or file path), and the files are generally provided as a ZIP file. Example artifact name:
   * SampleApp_Windows.zip The input artifact of an action must exactly match the output artifact
   * declared in a preceding action, but the input artifact does not have to be the next action in
   * strict sequence from the action that
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputArtifactSchema: Schema<InputArtifact> = s.object<InputArtifact>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
