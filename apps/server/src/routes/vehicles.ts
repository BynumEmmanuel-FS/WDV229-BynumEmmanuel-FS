import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
import {
  CarsXESpecsResponseSchema,
  CarsXEYearMakeModelResponseSchema,
} from "@repo/shared/schemas/vehicles/carsxe.ts";
import { VehicleRecordSchema } from "@repo/shared/schemas/vehicles/data.ts";
import {
  VehicleMaintenanceFormSchema,
  VehicleSearchFormSchema,
} from "@repo/shared/schemas/vehicles/forms.ts";
import axios, { AxiosError } from "axios";
import { Router } from "express";
import * as z from "zod/v4";
import { Garage, Maintenance, Vehicles } from "../database/app.ts";
import { authenticate, getUser } from "../middleware/authenticate.ts";

const router = Router();
router.use(authenticate);

router.get(process.env.VITE_VEHICLE_API_ROUTE!, async (req, res) => {
  const email = await getUser(req, res);

  try {
    const garageVehicles = await Garage.find({ owner: email }).toArray();

    const specs: Array<z.infer<VehicleRecordSchema>> = [];
    for (const garaged of garageVehicles) {
      const vehicleSpecs = await Vehicles.findOne({ vin: garaged.vin });
      if (vehicleSpecs) {
        const parsed = await VehicleRecordSchema.parseAsync(vehicleSpecs);
        specs.push(parsed);
      }
    }

    return res.status(202).json(specs);
  } catch (error: unknown) {
    // pass
  }
});

router.post(process.env.VITE_VEHICLE_SEARCH_API_ROUTE!, async (req, res) => {
  const email = await getUser(req, res);
  if (!email) return res.status(401).send("User not authenticated");

  const parsedFormData = await VehicleSearchFormSchema.safeParseAsync(req.body);
  if (!parsedFormData.success) {
    console.error(parseErrors(parsedFormData.error));
    return res.status(422).json({
      errors: parseErrors(parsedFormData.error),
    });
  }
  const search = parsedFormData.data;

  try {
    if ("vin" in search) {
      const resp = await axios.get(`${process.env.CARS_XE_API_URL}/specs`, {
        params: {
          key: process.env.CARS_XE_API_KEY,
          vin: search.vin,
        },
      });
      const data = await CarsXESpecsResponseSchema.parseAsync(resp.data);
      return res.status(200).json(data);
    } else {
      const resp = await axios.get(`${process.env.CARS_XE_API_URL}/v1/ymm`, {
        params: {
          key: process.env.CARS_XE_API_KEY,
          year: search.year,
          make: search.make,
          model: search.model,
          allTrimOptions: 1,
        },
      });
      console.log(resp.data);
      const data = await CarsXEYearMakeModelResponseSchema.parseAsync(
        resp.data,
      );
      return res.status(200).json(data);
    }
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      console.error({ code: error.code, message: error.response?.data });
    } else if (error instanceof z.ZodError) {
      console.error(error);
    }
    // console.error(error);
  }
});

router.post(
  process.env.VITE_VEHICLE_MAINT_HISTORY_API_ROUTE!,
  async (req, res) => {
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
  },
);

router.get(
  process.env.VITE_VEHICLE_MAINT_HISTORY_API_ROUTE!,
  async (req, res) => {
    const email = await getUser(req, res);

    try {
      if ("vin" in req.params) {
        const history = await Maintenance.find({
          vin: req.params["vin"],
        }).toArray();
        const parsed = await z
          .array(VehicleMaintenanceFormSchema)
          .parseAsync(history);
        return res.status(200).json(parsed);
      } else {
        const garage = await Garage.find({ email }).toArray();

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
  },
);

export default router;
