import { UserAuthSchema } from "@repo/shared/schemas/authentication.ts";
import { client } from "./index.ts";
import * as z from "zod/v4";

const AuthDB = client.db("auth");

export const Users = AuthDB.collection<z.infer<UserAuthSchema>>("users");
