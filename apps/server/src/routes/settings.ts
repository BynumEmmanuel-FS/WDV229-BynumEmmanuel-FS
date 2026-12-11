import express, { type Request, type Response } from "express";
import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
import { authenticate, getUser } from "../middleware/authenticate.ts";
import {
  AuthCookieSchema,
  ChangeUsernameFormSchema,
  UsernameSchema,
} from "@repo/shared/schemas/authentication.ts";
import { Users } from "../database/auth.ts";

const router = express.Router();

router.use(authenticate);

router.put(
  process.env.VITE_USERNAME_SETTING_API_ROUTE!,
  async (req: Request, res: Response) => {
    const user = req.get("user");
    console.log(user);
    const email = await getUser(req, res);

    const parsedFormData = await ChangeUsernameFormSchema.safeParseAsync(
      req.body,
    );
    if (!parsedFormData.success) {
      return res.status(400).json({
        errors: parseErrors(parsedFormData.error),
      });
    }

    const updated = await Users.findOneAndUpdate(
      { email },
      { username: { $set: parsedFormData.data.username } },
    );
    if (updated === null) {
      res.clearCookie(process.env.AUTH_COOKIE_KEY!);
      res.status(404).send("User's account not found");
    }

    return res.status(202).send("Username updated");
  },
);
