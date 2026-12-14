import {
  AuthCookieSchema,
  ChangeUsernameFormSchema,
  UsernameSchema,
} from "@repo/shared/schemas/authentication.ts";
import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
import { CarsXESpecsResponseSchema } from "@repo/shared/schemas/vehicles/carsxe.ts";
import { AddVehicleFormSchema } from "@repo/shared/schemas/vehicles/forms.ts";
import axios from "axios";
import express, { type Request, type Response } from "express";
import { MongoError } from "mongodb";
import * as z from "zod/v4";
import { Garage, Vehicles } from "../database/app.ts";
import { Users } from "../database/auth.ts";
import { authenticate, getUser } from "../middleware/authenticate.ts";

const router = express.Router();

router.use(authenticate);

router.post(process.env.VITE_VEHICLE_SETTING_API_ROUTE!, async (req, res) => {
  const email = await getUser(req, res);

  try {
    const { vin } = await AddVehicleFormSchema.parseAsync(req.body);
    const specResp = await axios.get(`${process.env.CARS_XE_API_URL}/specs`, {
      params: {
        key: process.env.CARS_XE_API_KEY,
        vin,
      },
    });
    const specs = await CarsXESpecsResponseSchema.parseAsync(specResp.data);

    const savedVehicle = await Vehicles.findOne({ vin });
    if (!savedVehicle) {
      const saveResp = await Vehicles.insertOne({ ...specs, vin });
      if (!saveResp.acknowledged) {
        return res.status(400).send("Vehicle rejected by mongodb");
      }
    }

    const savedOwner = await Garage.findOne({ vin, owner: email });
    if (savedOwner) {
      return res.status(406).send("Vehicle already in garage");
    }

    const saveOwnerResp = await Garage.insertOne({ vin, owner: email });
    if (!saveOwnerResp.acknowledged) {
      return res.status(400).send("Ownership rejected by mongodb");
    }

    return res.status(201).send("Vehicle Ownership Accepted");
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return res.status(406).json(parseErrors(error));
    } else if (error instanceof MongoError) {
      return res.status(Number(error.code) ?? 500).send(error.message);
    }
    console.error(error);
  }
});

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

export default router;
