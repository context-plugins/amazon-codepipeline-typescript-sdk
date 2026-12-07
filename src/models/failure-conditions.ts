import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";
import { resultFailureConditionsSchema, type ResultFailureConditions } from "./result-failure-conditions.js";
import { retryConfigurationSchema, type RetryConfiguration } from "./retry-configuration.js";

export type FailureConditions = {
  /**
   * The specified result for when the failure conditions are met, such as rolling back the stage.
   */
  result?: ResultFailureConditions;
  retryConfiguration?: RetryConfiguration;
  /**
   * The conditions that are configured as failure conditions. For more information about
   * conditions, see Stage conditions and How do stage conditions work?.
   */
  conditions?: Condition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureConditionsSchema: Schema<FailureConditions> = s.object<FailureConditions>(
  {
    result: s.optional(s.lazy(() => resultFailureConditionsSchema)),
    retryConfiguration: s.optional(s.lazy(() => retryConfigurationSchema)),
    conditions: s.optional(s.array(s.lazy(() => conditionSchema))),
  },
  { additionalProperties: s.json() },
);
