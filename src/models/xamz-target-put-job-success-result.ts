import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutJobSuccessResult = {
  CodePipeline20150709PutJobSuccessResult: "CodePipeline_20150709.PutJobSuccessResult",
} as const;
export type XAmzTargetPutJobSuccessResult =
  | (typeof XAmzTargetPutJobSuccessResult)[keyof typeof XAmzTargetPutJobSuccessResult]
  | (string & {});

export const xAmzTargetPutJobSuccessResultSchema: EnumSchema<XAmzTargetPutJobSuccessResult> =
  s.enumOf<XAmzTargetPutJobSuccessResult>(XAmzTargetPutJobSuccessResult);
