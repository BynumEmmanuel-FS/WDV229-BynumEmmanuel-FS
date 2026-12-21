import { Router } from "express";
import * as z from "zod/v4";
import { Garage, Maintenance } from "../database/app.ts";
import {
  authCookie,
  authenticate,
  getUser,
} from "../middleware/authenticate.ts";
import {
  GetGarageMaintRoute,
  PostGarageMaintRoute,
} from "@repo/shared/schemas/vehicle/routes.ts";
import { MongoError } from "mongodb";

const router = Router();
router.use(authenticate);

router
  .route(process.env.VITE_GARAGE_MAINT_ROUTE!)
  .get(async (req, res) => {
    const { email } = await authCookie(req, res);

    try {
      if ("vin" in req.params) {
        const history = await Maintenance.find({
          vin: req.params["vin"],
        }).toArray();

        return res
          .status(200)
          .json(await GetGarageMaintRoute.output.parseAsync(history));
      } else {
        const garage = await Garage.find({ owner: email }).toArray();

        const history = [];
        for (const { vin } of garage) {
          history.push(...(await Maintenance.find({ vin }).toArray()));
        }

        return res
          .status(200)
          .json(await GetGarageMaintRoute.output.parseAsync(history));
      }
    } catch (error: unknown) {
      if (error instanceof MongoError) {
        return res.status(503).send("Database Service Unavailable");
      } else if (error instanceof z.ZodError) {
        return res.status(500).send("Maintenance Data Corrupted");
      }
    }
  })
  .post(async (req, res) => {
    try {
      const data = await PostGarageMaintRoute.input.parseAsync(req.body);

      if (data.mileage) {
        const mileageConflict = await Maintenance.findOne({
          mileage: { $gt: data.mileage },
        });
        if (mileageConflict) {
          return res
            .status(421)
            .send("Mileage cannot be lower than saved mileage");
        }
      }

      const insertion = await Maintenance.insertOne(data);
      if (!insertion.acknowledged) {
        return res.status(500).send("Maintenance rejected by MongoDB");
      }

      return res.status(201).json(
        await PostGarageMaintRoute.output.parseAsync({
          message: "Maintenance Recorded",
          maintenance: await Maintenance.find({ vin: data.vin }).toArray(),
        }),
      );
    } catch (error: unknown) {
      if (error instanceof MongoError) {
        return res.status(503).send("Database Service Unavailable");
      } else if (error instanceof z.ZodError) {
        return res.status(500).send("Maintenance Data Corrupted");
      }
    }
  });

export default router;
