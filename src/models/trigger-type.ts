import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of change-detection method, command, or user interaction that started a pipeline
 * execution.
 */
export const TriggerType = {
  CreatePipeline: "CreatePipeline",
  StartPipelineExecution: "StartPipelineExecution",
  PollForSourceChanges: "PollForSourceChanges",
  Webhook: "Webhook",
  CloudWatchEvent: "CloudWatchEvent",
  PutActionRevision: "PutActionRevision",
  WebhookV2: "WebhookV2",
  ManualRollback: "ManualRollback",
  AutomatedRollback: "AutomatedRollback",
} as const;
export type TriggerType = (typeof TriggerType)[keyof typeof TriggerType] | (string & {});

export const triggerTypeSchema: EnumSchema<TriggerType> = s.enumOf<TriggerType>(TriggerType);
