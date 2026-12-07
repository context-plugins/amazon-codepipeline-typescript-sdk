import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaExecutorConfiguration = {
  /** The ARN of the Lambda function used by the action engine. */
  lambdaFunctionArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaExecutorConfigurationSchema: Schema<LambdaExecutorConfiguration> =
  s.object<LambdaExecutorConfiguration>(
    {
      lambdaFunctionArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
