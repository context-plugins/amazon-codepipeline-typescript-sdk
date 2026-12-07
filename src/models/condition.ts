import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultSchema, type Result } from "./result.js";
import { ruleDeclarationSchema, type RuleDeclaration } from "./rule-declaration.js";

export type Condition = {
  /**
   * The action to be done when the condition is met. For example, rolling back an execution for a
   * failure condition.
   */
  result?: Result;
  /** The rules that make up the condition. */
  rules?: RuleDeclaration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionSchema: Schema<Condition> = s.object<Condition>(
  {
    result: s.optional(s.lazy(() => resultSchema)),
    rules: s.optional(s.array(s.lazy(() => ruleDeclarationSchema))),
  },
  { additionalProperties: s.json() },
);
