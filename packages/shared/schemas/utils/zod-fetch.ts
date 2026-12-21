import * as z from "zod/v4";

interface HttpResponse<Schema extends z.ZodType> {
  data: z.output<Schema>;
  status: number;
  headers: Headers;
}

interface HttpRequestConfig<Schema extends z.ZodType> {
  response: Schema;
  headers?: HeadersInit;
  signal?: AbortSignal;
}

type GETReqConfig<
  ResSchema extends z.ZodType = z.ZodAny,
  ReqSchema extends z.ZodType = z.ZodAny,
> = HttpRequestConfig<ResSchema> & {
  query: z.infer<ReqSchema>;
};

interface HttpBody<
  ReqBody extends z.ZodType,
  ResBody extends z.ZodType,
> extends HttpRequestConfig<ResBody> {
  schema: ReqBody;
  body: NoInfer<z.input<ReqBody>>;
}

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

class HttpClient {
  private _baseURL: string;

  constructor(baseURL: string) {
    this._baseURL = baseURL;
  }

  private async request<Schema extends z.ZodType>(
    path: string,
    method: HttpMethod,
    config: HttpRequestConfig<Schema>,
    body?: BodyInit,
  ): Promise<HttpResponse<Schema>> {
    const response = await fetch(new URL(path, this._baseURL), {
      method,
      headers: config.headers,
      signal: config.signal,
      body,
    });

    if (!response.ok) {
      throw new HttpError(response);
    }

    const text = await response.text();

    const raw: unknown = text.length ? JSON.parse(text) : undefined;

    const data = await config.response.parseAsync(raw);

    return {
      data,
      status: response.status,
      headers: response.headers,
    };
  }

  async get<Schema extends z.ZodType>(
    path: string,
    config: HttpRequestConfig<Schema>,
  ) {
    return this.request(path, "GET", config);
  }

  async post<ReqSchema extends z.ZodType, ResSchema extends z.ZodType>(
    path: string,
    config: HttpBody<ReqSchema, ResSchema>,
  ) {
    const body = await config.schema.parseAsync(config.body);

    const headers = new Headers(config.headers);
    headers.set("Content-Type", "application/json");

    return this.request(
      path,
      "POST",
      { ...config, headers },
      JSON.stringify(body),
    );
  }

  async put<ReqSchema extends z.ZodType, ResSchema extends z.ZodType>(
    path: string,
    config: HttpBody<ReqSchema, ResSchema>,
  ) {
    const body = await config.schema.parseAsync(config.body);

    const headers = new Headers(config.headers);
    headers.set("Content-Type", "application/json");

    return this.request(
      path,
      "PUT",
      { ...config, headers },
      JSON.stringify(body),
    );
  }
}

class HttpError extends Error {
  readonly response: Response;

  constructor(response: Response) {
    super(`HTTP ${response.status}`);
    this.response = response;
    this.name = "HttpError";
  }
}
