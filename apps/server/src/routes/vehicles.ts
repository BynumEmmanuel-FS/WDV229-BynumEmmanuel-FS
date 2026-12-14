import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
import { VehicleSearchFormSchema } from "@repo/shared/schemas/vehicles/forms.ts";
import {
  CarsXESpecsResponseSchema,
  CarsXEYearMakeModelResponseSchema,
} from "@repo/shared/schemas/vehicles/carsxe.ts";
import axios, { AxiosError } from "axios";
import { Router } from "express";
import * as z from "zod/v4";
import { authenticate, getUser } from "../middleware/authenticate.ts";
import { Garage, Vehicles } from "../database/app.ts";
import { VehicleRecordSchema } from "@repo/shared/schemas/vehicles/data.ts";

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

export default router;
