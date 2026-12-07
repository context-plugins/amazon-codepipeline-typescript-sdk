import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the failure. */
export const TypeFailureDetails = {
  JobFailed: "JobFailed",
  ConfigurationError: "ConfigurationError",
  PermissionError: "PermissionError",
  RevisionOutOfSync: "RevisionOutOfSync",
  RevisionUnavailable: "RevisionUnavailable",
  SystemUnavailable: "SystemUnavailable",
} as const;
export type TypeFailureDetails = (typeof TypeFailureDetails)[keyof typeof TypeFailureDetails] | (string & {});

export const typeFailureDetailsSchema: EnumSchema<TypeFailureDetails> =
  s.enumOf<TypeFailureDetails>(TypeFailureDetails);
