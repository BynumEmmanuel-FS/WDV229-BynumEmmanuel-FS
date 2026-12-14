import { VehicleRecordSchema } from "@repo/shared/schemas/vehicles/data.js";
import { Router } from "express";
import type z from "zod/v4";
import { Garage, Vehicles } from "../database/app.ts";
import { authenticate, getUser } from "../middleware/authenticate.ts";

const router = Router();
router.use(authenticate);

export default router;
