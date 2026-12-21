import { ProfileSchema } from "@repo/shared/schemas/auth/data.ts";
import {
  GarageMaintData,
  GarageVehicleData,
} from "@repo/shared/schemas/vehicle/data.ts";
import * as z from "zod/v4";
import { client } from "./index.ts";
import type { SpecsData } from "@repo/shared/schemas/vehicle/carsxe.ts";

const AppDB = client.db("app");

const Garage = AppDB.collection<z.infer<typeof GarageVehicleData>>("garage");

const Profiles = AppDB.collection<z.infer<typeof ProfileSchema>>("profiles");
Profiles.createIndex({ email: 1 }, { unique: true });

const Vehicles = AppDB.collection<z.infer<typeof SpecsData>>("vehicles");
Vehicles.createIndex({ vin: 1 });

const Maintenance = AppDB.collection<z.infer<typeof GarageMaintData>>("maint");
Maintenance.createIndex({ vin: 1 });

export { Garage, Maintenance, Profiles, Vehicles };
