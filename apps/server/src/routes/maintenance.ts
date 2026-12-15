import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
import { VehicleMaintenanceFormSchema } from "@repo/shared/schemas/vehicles/forms.ts";
import { AxiosError } from "axios";
import { Router } from "express";
import * as z from "zod/v4";
import { Garage, Maintenance } from "../database/app.ts";
import { authenticate, getUser } from "../middleware/authenticate.ts";

const router = Router();
router.use(authenticate);

router.post(process.env.VITE_MAINT_HISTORY_API_ROUTE!, async (req, res) => {
  const email = await getUser(req, res);

  try {
    const data = await VehicleMaintenanceFormSchema.parseAsync(req.body);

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
      return res.status(406).send("Maintenance rejected by MongoDB");
    }

    const history = await Maintenance.find({ vin: data.vin }).toArray();
    return res.status(201).json(history);
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      console.error({ code: error.code, message: error.response?.data });
    } else if (error instanceof z.ZodError) {
      res.send(422).json(parseErrors(error));
    }
  }
});

router.get(process.env.VITE_MAINT_HISTORY_API_ROUTE!, async (req, res) => {
  const email = await getUser(req, res);

  try {
    if ("vin" in req.query) {
      const history = await Maintenance.find({
        vin: req.query["vin"],
      }).toArray();
      const parsed = await z
        .array(VehicleMaintenanceFormSchema)
        .parseAsync(history);
      return res.status(200).json(parsed);
    } else {
      const garage = await Garage.find({ owner: email }).toArray();

      const history = [];
      for (const { vin } of garage) {
        history.push(...(await Maintenance.find({ vin }).toArray()));
      }

      const parsed = await z
        .array(VehicleMaintenanceFormSchema)
        .parseAsync(history);
      return res.status(200).json(parsed);
    }
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      console.error({ code: error.code, message: error.response?.data });
    } else if (error instanceof z.ZodError) {
      res.send(422).json(parseErrors(error));
    }
  }
});

export default router;
