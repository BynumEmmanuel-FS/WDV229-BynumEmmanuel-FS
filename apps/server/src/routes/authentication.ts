import { ProfileSchema, UserSchema } from "@repo/shared/schemas/auth/data.ts";
import {
  AuthRoute,
  GetAuthRoute,
  RegisterRoute,
} from "@repo/shared/schemas/auth/routes.ts";
import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
import { compare, hash } from "bcrypt";
import { Router } from "express";
import { MongoError } from "mongodb";
import { ZodError } from "zod/v4";
import { Profiles } from "../database/app.ts";
import { Users } from "../database/auth.ts";
import {
  authCookie,
  authenticate,
  createCookie,
} from "../middleware/authenticate.ts";

const router = Router();

router
  .route(process.env.VITE_AUTH_ROUTE!)
  .get(authenticate, async (req, res) => {
    const { email } = await authCookie(req, res);

    try {
      const user = await Users.findOne({ email });
      const profile = await Profiles.findOne({ email });

      if (!!user && !!profile) {
        if (
          (await UserSchema.validateAsync(user)) &&
          (await ProfileSchema.validateAsync(profile))
        ) {
          return res
            .status(201)
            .json(await GetAuthRoute.output.parseAsync(profile));
        }

        await Users.deleteOne({ email });
        await Profiles.deleteOne({ email });
      }

      res.clearCookie(process.env.AUTH_COOKIE_KEY!);

      if (!user || !profile) {
        return res.status(401).send("User Not Authenticated");
      } else {
        return res.status(500).send("User Data Corrupted");
      }
    } catch (error: unknown) {
      if (error instanceof MongoError) {
        res.clearCookie(process.env.AUTH_COOKIE_KEY!);
        return res.status(503).send("Database Service Unavailable");
      } else if (error instanceof ZodError) {
        res.clearCookie(process.env.AUTH_COOKIE_KEY!);
        return res.status(500).send("User Data Corrupted");
      }
    }
  })
  .post(async (req, res) => {
    try {
      const { email, ...data } = await RegisterRoute.input.parseAsync(req.body);

      const conflict =
        (await Users.findOne({ email })) ?? (await Profiles.findOne({ email }));
      if (conflict !== null) {
        return res.status(423).send("Email Address Already Registered");
      }

      const user = await Users.insertOne({
        username: data.username,
        email,
        password: await hash(data.password + process.env.PASSWORD_PEPPER, 10),
      });
      if (!user.acknowledged) {
        return res.status(503).send("Data Not Accepted By Database");
      }

      const profile = await Profiles.insertOne({
        firstname: data.firstname,
        lastname: data.lastname,
        email,
        phone: data.phone,
      });
      if (!profile.acknowledged) {
        await Users.deleteOne({ email });
        return res.status(503).send("Data Not Accepted By Database");
      }

      return res.status(201).send("Successfully Registered");
    } catch (error: unknown) {
      if (error instanceof MongoError) {
        return res.status(503).send("Database Service Unavailable");
      } else if (error instanceof ZodError) {
        return res.status(422).send("Invalid Registration Data");
      }
    }
  })
  .put(async (req, res) => {
    try {
      const { username, password } = await AuthRoute.input.parseAsync(req.body);

      const user = await Users.findOne({ username });
      if (!user) {
        return res.status(401).send("Invalid Username/Password");
      }

      const authenticated = await compare(
        password + process.env.PASSWORD_PEPPER,
        user.password,
      );
      if (!authenticated) {
        return res.status(401).send("Invalid Username/Password");
      }

      const profile = await Profiles.findOne({ email: user.email });
      if (!profile) {
        await Users.deleteOne({ username });
        return res
          .status(404)
          .send("User Data Corrupted; Please Register Again");
      }
      console.dir(profile);

      createCookie(res, { email: user.email });
      return res.status(201).json({
        message: "Successfully Authenticated",
        user: profile,
      });
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        return res.status(422).json(parseErrors(error));
      }
    }
  })
  .delete(authenticate, async (_, res) => {
    res.clearCookie(process.env.AUTH_COOKIE_KEY!);
    res.status(200).send("User session ended");
  });

export default router;
