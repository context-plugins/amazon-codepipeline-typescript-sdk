import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsSessionCredentials = {
  /** The access key for the session. */
  accessKeyId: string;
  /** The secret access key for the session. */
  secretAccessKey: string;
  /** The token for the session. */
  sessionToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsSessionCredentialsSchema: Schema<AwsSessionCredentials> = s.object<AwsSessionCredentials>(
  {
    accessKeyId: s.string(),
    secretAccessKey: s.string(),
    sessionToken: s.string(),
  },
  { additionalProperties: s.json() },
);
