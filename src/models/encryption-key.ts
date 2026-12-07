import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EncryptionKey = {
  /**
   * The ID used to identify the key. For an Amazon Web Services KMS key, you can use the key ID,
   * the key ARN, or the alias ARN. Aliases are recognized only in the account that created the KMS
   * key. For cross-account actions, you can only use the key ID or key ARN to identify the key.
   * Cross-account actions involve using the role from the other account (AccountB), so specifying
   * the key ID will use the key from the other account (AccountB).
   */
  id: string;
  /**
   * The type of encryption key, such as an Amazon Web Services KMS key. When creating or updating a
   * pipeline, the value must be set to 'KMS'.
   *
   * @default "KMS"
   */
  type?: "KMS";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionKeySchema: Schema<EncryptionKey> = s.object<EncryptionKey>(
  {
    id: s.string(),
    type: s.defaulted(s.literal("KMS"), "KMS"),
  },
  { additionalProperties: s.json() },
);
