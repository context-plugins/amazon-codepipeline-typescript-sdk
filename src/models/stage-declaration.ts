import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionDeclarationSchema, type ActionDeclaration } from "./action-declaration.js";
import { beforeEntryConditionsSchema, type BeforeEntryConditions } from "./before-entry-conditions.js";
import { blockerDeclarationSchema, type BlockerDeclaration } from "./blocker-declaration.js";
import { failureConditionsSchema, type FailureConditions } from "./failure-conditions.js";
import { successConditionsSchema, type SuccessConditions } from "./success-conditions.js";

export type StageDeclaration = {
  /** The name of the stage. */
  name: string;
  /** Reserved for future use. */
  blockers?: BlockerDeclaration[];
  /** The actions included in a stage. */
  actions: ActionDeclaration[];
  onFailure?: FailureConditions;
  onSuccess?: SuccessConditions;
  beforeEntry?: BeforeEntryConditions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageDeclarationSchema: Schema<StageDeclaration> = s.object<StageDeclaration>(
  {
    name: s.string(),
    blockers: s.optional(s.array(s.lazy(() => blockerDeclarationSchema))),
    actions: s.array(s.lazy(() => actionDeclarationSchema)),
    onFailure: s.optional(s.lazy(() => failureConditionsSchema)),
    onSuccess: s.optional(s.lazy(() => successConditionsSchema)),
    beforeEntry: s.optional(s.lazy(() => beforeEntryConditionsSchema)),
  },
  { additionalProperties: s.json() },
);
