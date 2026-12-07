import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutJobFailureResult = {
  CodePipeline20150709PutJobFailureResult: "CodePipeline_20150709.PutJobFailureResult",
} as const;
export type XAmzTargetPutJobFailureResult =
  | (typeof XAmzTargetPutJobFailureResult)[keyof typeof XAmzTargetPutJobFailureResult]
  | (string & {});

export const xAmzTargetPutJobFailureResultSchema: EnumSchema<XAmzTargetPutJobFailureResult> =
  s.enumOf<XAmzTargetPutJobFailureResult>(XAmzTargetPutJobFailureResult);
