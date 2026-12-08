import { ProfileSchema } from "@repo/shared/schemas/authentication.ts";
import { client } from "./index.ts";
import * as z from "zod/v4";

const AppDB = client.db("app");

export const Profiles = AppDB.collection<z.infer<ProfileSchema>>("profiles");
