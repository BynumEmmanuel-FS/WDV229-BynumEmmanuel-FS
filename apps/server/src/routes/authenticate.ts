import {
  AuthFormSchema,
  AuthRegistrationFormSchema,
} from "@repo/shared/schemas/authentication.ts";
import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
import { Router, type Request, type Response } from "express";
import { Users } from "../database/auth.ts";
import { Profiles } from "../database/app.ts";
import * as bcrypt from "bcrypt";
import * as mongo from "mongodb";
import { authenticate, getUser } from "../middleware/authenticate.ts";

const router = Router();

router.post(
  process.env.VITE_AUTHENTICATION_API_ROUTE!,
  async (req: Request, res: Response) => {
    console.dir(req.body);
    const parsed = await AuthFormSchema.safeParseAsync(req.body);
    if (!parsed.success) {
      return res.status(406).json(parseErrors(parsed.error));
    }
    const { username, password } = parsed.data;

    const user = await Users.findOne({ username });
    if (!user) {
      return res.status(404).send("Invalid Username/Password");
    }

    const authenticated = await bcrypt.compare(
      password + process.env.PASSWORD_PEPPER,
      user.password,
    );
    if (!authenticated) {
      return res.status(404).send("Invalid Username/Password");
    }
    const { email } = user;

    const profile = await Profiles.findOne({ email });
    if (!profile) {
      return res.status(404).send("No profile exists for this user");
    }

    res.cookie(
      process.env.AUTH_COOKIE_KEY!,
      { email },
      {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 15,
      },
    );

    res.status(202).json(profile);
  },
);

router.get(
  process.env.VITE_AUTHENTICATION_API_ROUTE!,
  authenticate,
  async (req, res) => {
    const email = await getUser(req, res);
    if (!email) res.status(401).send("User not authenticated");

    const profile = await Profiles.findOne({ email });
    if (!profile) {
      res.clearCookie(process.env.AUTH_COOKIE_KEY!);
      res.status(401).send("User not authenticated");
    }

    res.status(201).json(profile);
  },
);

router.delete(
  process.env.VITE_AUTHENTICATION_API_ROUTE!,
  authenticate,
  async (req, res) => {
    const email = await getUser(req, res);
    if (!email) res.status(401).send("User not authenticated");

    res.clearCookie(process.env.AUTH_COOKIE_KEY!);
    res.status(200).send("User session ended");
  },
);

router.post(
  process.env.VITE_AUTH_REGISTRATION_API_ROUTE!,
  async (req: Request, res: Response) => {
    try {
      const parsed = await AuthRegistrationFormSchema.safeParseAsync(req.body);
      if (!parsed.success) {
        return res.status(406).json(parseErrors(parsed.error));
      }
      const data = parsed.data;

      const createdUser = await Users.insertOne({
        username: data.username,
        email: data.email,
        password: await bcrypt.hash(
          data.password + process.env.PASSWORD_PEPPER,
          10,
        ),
      });
      if (!createdUser.acknowledged) {
        return res.status(400).send("Insertion of user rejected by mongodb");
      }

      const createdProfile = await Profiles.insertOne({
        firstname: data.firstname,
        lastname: data.lastname,
        phone: data.phone,
        email: data.email,
      });
      if (!createdProfile.acknowledged) {
        return res.status(400).send("Insertion of profile rejected by mongodb");
      }

      return res.status(201).send("Account Created");
    } catch (error: unknown) {
      if (error instanceof mongo.MongoError) {
        res.status(Number(error.code ?? 401)).send(error.message);
      } else {
        console.error(error);
      }
    }
  },
);

export default router;
