import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionTypeArtifactDetailsSchema,
  type ActionTypeArtifactDetails,
} from "./action-type-artifact-details.js";
import { actionTypeExecutorSchema, type ActionTypeExecutor } from "./action-type-executor.js";
import { actionTypeIdentifierSchema, type ActionTypeIdentifier } from "./action-type-identifier.js";
import { actionTypePermissionsSchema, type ActionTypePermissions } from "./action-type-permissions.js";
import { actionTypePropertySchema, type ActionTypeProperty } from "./action-type-property.js";
import { actionTypeUrlsSchema, type ActionTypeUrls } from "./action-type-urls.js";

export type ActionTypeDeclaration = {
  /** The description for the action type to be updated. */
  description?: string;
  executor: ActionTypeExecutor;
  id: ActionTypeIdentifier;
  inputArtifactDetails: ActionTypeArtifactDetails;
  outputArtifactDetails: ActionTypeArtifactDetails;
  permissions?: ActionTypePermissions;
  /** The properties of the action type to be updated. */
  properties?: ActionTypeProperty[];
  urls?: ActionTypeUrls;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTypeDeclarationSchema: Schema<ActionTypeDeclaration> = s.object<ActionTypeDeclaration>(
  {
    description: s.optional(s.string()),
    executor: actionTypeExecutorSchema,
    id: actionTypeIdentifierSchema,
    inputArtifactDetails: actionTypeArtifactDetailsSchema,
    outputArtifactDetails: actionTypeArtifactDetailsSchema,
    permissions: s.optional(s.lazy(() => actionTypePermissionsSchema)),
    properties: s.optional(s.array(s.lazy(() => actionTypePropertySchema))),
    urls: s.optional(s.lazy(() => actionTypeUrlsSchema)),
  },
  { additionalProperties: s.json() },
);
