import { VehicleSchema } from "@repo/shared/schemas/vehicles.ts";
import { ProfileSchema } from "@repo/shared/schemas/authentication.ts";
import { client } from "./index.ts";
import * as z from "zod/v4";

const AppDB = client.db("app");

const Profiles = AppDB.collection<z.infer<ProfileSchema>>("profiles");
Profiles.createIndex({ email: 1 }, { unique: true });

const Vehicles = AppDB.collection<z.infer<VehicleSchema>>("vehicles");
Vehicles.createIndex({ vin: 1 });

export { Profiles, Vehicles };
