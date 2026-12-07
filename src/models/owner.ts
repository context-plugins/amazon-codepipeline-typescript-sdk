import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The creator of the action being called. There are three valid values for the Owner field in the
 * action category section within your pipeline structure: AWS, ThirdParty, and Custom. For more
 * information, see Valid Action Types and Providers in CodePipeline .
 */
export const Owner = {
  Aws: "AWS",
  ThirdParty: "ThirdParty",
  Custom: "Custom",
} as const;
export type Owner = (typeof Owner)[keyof typeof Owner] | (string & {});

export const ownerSchema: EnumSchema<Owner> = s.enumOf<Owner>(Owner);
