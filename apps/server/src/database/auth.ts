import { UserAuthSchema } from "@repo/shared/schemas/authentication.ts";
import { client } from "./index.ts";
import * as z from "zod/v4";

const AuthDB = client.db("auth");

const Users = AuthDB.collection<z.infer<UserAuthSchema>>("users");
Users.createIndex({ username: 1 }, { unique: true });
Users.createIndex({ email: 1 }, { unique: true });

export { Users };
