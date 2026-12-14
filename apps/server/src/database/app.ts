import { ProfileSchema } from "@repo/shared/schemas/authentication.ts";
import {
  VehicleOwnerSchema,
  VehicleRecordSchema,
} from "@repo/shared/schemas/vehicles/data.ts";
import * as z from "zod/v4";
import { client } from "./index.ts";

const AppDB = client.db("app");

const Garage = AppDB.collection<z.infer<VehicleOwnerSchema>>("garage");

const Profiles = AppDB.collection<z.infer<ProfileSchema>>("profiles");
Profiles.createIndex({ email: 1 }, { unique: true });

const Vehicles = AppDB.collection<z.infer<VehicleRecordSchema>>("vehicles");
Vehicles.createIndex({ vin: 1 });

export { Garage, Profiles, Vehicles };
