import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobWorkerExecutorConfiguration = {
  /**
   * The accounts in which the job worker is configured and might poll for jobs as part of the
   * action execution.
   */
  pollingAccounts?: string[];
  /**
   * The service Principals in which the job worker is configured and might poll for jobs as part of
   * the action execution.
   */
  pollingServicePrincipals?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobWorkerExecutorConfigurationSchema: Schema<JobWorkerExecutorConfiguration> =
  s.object<JobWorkerExecutorConfiguration>(
    {
      pollingAccounts: s.optional(s.array(s.string())),
      pollingServicePrincipals: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
