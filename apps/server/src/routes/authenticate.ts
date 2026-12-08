import {
  AuthFormSchema,
  AuthRegistrationFormSchema,
} from "@repo/shared/schemas/authentication.ts";
import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
import { Router, type Request, type Response } from "express";

const router = Router();

router.post(
  process.env.VITE_AUTHENTICATION_API_ROUTE!,
  async (req: Request, res: Response) => {
    console.dir(req.body);
    const parsed = await AuthFormSchema.safeParseAsync(req.body);
    if (!parsed.success) {
      return res.json({
        status: 406,
        errors: parseErrors(parsed.error),
      });
    }

    res.send(200);
  },
);

router.post(
  process.env.VITE_AUTH_REGISTRATION_API_ROUTE!,
  async (req: Request, res: Response) => {
    const parsed = await AuthRegistrationFormSchema.safeParseAsync(req.body);
    if (!parsed.success) {
      return res.json({
        status: 406,
        errors: parseErrors(parsed.error),
      });
    }

    res.send(200);
  },
);

export default router;
