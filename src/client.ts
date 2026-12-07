import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AwsCodepipeline } from "./resources/aws-codepipeline.js";
import { Executions } from "./resources/executions.js";
import { Operations } from "./resources/operations.js";
import { Pipelines } from "./resources/pipelines.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS CodePipeline. 39 operation(s).
 */
export class AmazonCodepipelineClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #awsCodepipeline?: AwsCodepipeline;
  #executions?: Executions;
  #operations?: Operations;
  #pipelines?: Pipelines;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CODEPIPELINE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonCodepipelineClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get awsCodepipeline(): AwsCodepipeline {
    return (this.#awsCodepipeline ??= new AwsCodepipeline(this.#rawClient, this.#servers, this.#auth));
  }

  get executions(): Executions {
    return (this.#executions ??= new Executions(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get pipelines(): Pipelines {
    return (this.#pipelines ??= new Pipelines(this.#rawClient, this.#servers, this.#auth));
  }
}
