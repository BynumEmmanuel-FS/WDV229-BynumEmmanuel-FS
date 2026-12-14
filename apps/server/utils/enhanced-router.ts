// import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
// import * as express from "express";
// import { Router, type Request, type Response } from "express";
// import * as z from "zod/v4";

// export interface ParamsDictionary {
//   [key: string]: string | string[];
//   [key: number]: string;
// }

// export interface ParsedQs {
//   [key: string]: undefined | string | ParsedQs | (string | ParsedQs)[];
// }

// type MethodHandler<
//   Input extends z.ZodObject = z.ZodObject,
//   Output extends z.ZodObject = z.ZodObject,
//   Route extends string | RegExp = string,
//   Params = ParamsDictionary,
//   Query = ParsedQs,
//   Locals extends Record<string, any> = Record<string, any>,
// > = (
//   request: Request<Params, z.infer<Output>, z.infer<Input>, Query, Locals>,
//   response: Response<
//     z.infer<Output> | ReturnType<typeof parseErrors<Input>>,
//     Locals
//   >,
// ) => z.infer<Output> | Promise<z.infer<Output>>;

// type Schemas<
//   Input extends z.ZodObject = z.ZodObject,
//   Output extends z.ZodObject = z.ZodObject,
// > = {
//   input?: Input;
//   output?: Output;
// };

// export default class EnhancedRouter {
//   private router: Router;

//   constructor(...args: Parameters<typeof Router>) {
//     this.router = Router(...args);
//   }

//   get<
//     Input extends z.ZodObject = z.ZodObject,
//     Output extends z.ZodObject = z.ZodObject,
//     Route extends string | RegExp = string,
//     Params = ParamsDictionary,
//     Query = ParsedQs,
//     Locals extends Record<string, any> = Record<string, any>,
//   >(
//     path: Route,
//     ...handlers: Array<
//       MethodHandler<Input, Output, Route, Params, Query, Locals>
//     >
//   );
//   get<
//     Input extends z.ZodObject = z.ZodObject,
//     Output extends z.ZodObject = z.ZodObject,
//     Route extends string | RegExp = string,
//     Params = ParamsDictionary,
//     Query = ParsedQs,
//     Locals extends Record<string, any> = Record<string, any>,
//   >(
//     path: Route,
//     schemas: Schemas<Input, Output>,
//     ...handlers: Array<
//       MethodHandler<Input, Output, Route, Params, Query, Locals>
//     >
//   );
//   get<
//     Input extends z.ZodObject = z.ZodObject,
//     Output extends z.ZodObject = z.ZodObject,
//     Route extends string | RegExp = string,
//     Params = ParamsDictionary,
//     Query = ParsedQs,
//     Locals extends Record<string, any> = Record<string, any>,
//   >(
//     path: Route,
//     ...args:
//       | [
//           ...handlers: MethodHandler<
//             Input,
//             Output,
//             Route,
//             Params,
//             Query,
//             Locals
//           >[],
//         ]
//       | [
//           schemas: Schemas<Input, Output>,
//           ...handlers: MethodHandler<
//             Input,
//             Output,
//             Route,
//             Params,
//             Query,
//             Locals
//           >[],
//         ]
//   ) {
//     const [first] = args;

//     if (typeof first === "function") {
//       const handlers = [...args];
//     } else {
//       const schema = args[0] as Schemas<Input, Output>;
//       const handlers = args.slice(1) as Array<
//         MethodHandler<Input, Output, Route, Params, Query, Locals>
//       >;

//       return this.router.get(
//         path,
//         async (req, res, next) => {
//           if (!schema.input) return next();

//           const parsed = await schema.input.safeParseAsync(req.body);

//           if (!parsed.success) {
//             return res.status(406).json(parseErrors(parsed.error));
//           }

//           req.body = parsed.data;

//           next();
//         },
//         ...handlers,
//         async (req, res) => {
//           if (!schema.output) return res;
//         },
//       );
//     }
//   }
// }
