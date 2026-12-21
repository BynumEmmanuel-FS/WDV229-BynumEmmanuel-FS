import { SpecsData } from "@repo/shared/schemas/vehicle/carsxe.ts";
import {
  AddVehicleRoute,
  GetGarageRoute,
  GetGarageSpecsRoute,
} from "@repo/shared/schemas/vehicle/routes.ts";
import axios from "axios";
import { Router } from "express";
import { MongoError } from "mongodb";
import { ZodError } from "zod/v4";
import { Garage, Vehicles } from "../database/app.ts";
import { authCookie, authenticate } from "../middleware/authenticate.ts";

const router = Router().use(authenticate);

router
  .route(process.env.VITE_GARAGE_VEHICLE_ROUTE!)
  .get(async (req, res) => {
    const { email } = await authCookie(req, res);

    try {
      return GetGarageRoute.output.parseAsync(
        await Garage.find({ owner: email }).toArray(),
      );
    } catch (error: unknown) {
      if (error instanceof MongoError) {
        return res.status(503).send("Database Service Unavailable");
      } else if (error instanceof ZodError) {
        return res.status(500).send("Corrupted Garage Data");
      }
    }
  })
  .post(async (req, res) => {
    const { email } = await authCookie(req, res);

    try {
      const { vin } = await AddVehicleRoute.input.parseAsync(req.body);

      const addGarage = await Garage.insertOne({ owner: email, vin });
      if (!addGarage.acknowledged) {
        return res.status(503).send("Database Service Unavailable");
      }

      const existingSpecs = await Vehicles.findOne({ vin });
      if (!existingSpecs) {
        const response = await axios.get(
          `${process.env.CARS_XE_API_URL}/specs`,
          {
            params: {
              key: process.env.CARS_XE_API_KEY,
              vin,
            },
          },
        );
        const specs = await SpecsData.parseAsync(response.data);

        const addVehicle = await Vehicles.insertOne({ vin, ...specs });
        if (!addVehicle.acknowledged) {
          await Garage.deleteOne({ vin });
          return res.status(503).send("Database Service Unavailable");
        }
      }
    } catch (error: unknown) {
      if (error instanceof MongoError) {
        return res.status(503).send("Database Service Unavailable");
      } else if (error instanceof ZodError) {
        return res.status(500).send("Invalid VIN");
      }
    }
  });

router.get(process.env.VITE_GARAGE_SPECS_ROUTE!, async (req, res) => {
  const { email } = await authCookie(req, res);

  try {
    const specs = await Promise.all(
      await Garage.find({ owner: email })
        .map(async ({ vin }) => await Vehicles.findOne({ vin }))
        .toArray(),
    );

    return GetGarageSpecsRoute.output.parseAsync(specs);
  } catch (error: unknown) {
    if (error instanceof MongoError) {
      return res.status(503).send("Database Service Unavailable");
    } else if (error instanceof ZodError) {
      return res.status(500).send("Vehicle Spec Data Corrupted");
    }
  }
});

export default router;
