import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
import {
  CarsXESpecsResponseSchema,
  CarsXEYearMakeModelResponseSchema,
  VehicleSchema,
  VehicleSearchFormSchema,
} from "@repo/shared/schemas/vehicles.ts";
import axios, { AxiosError } from "axios";
import { Router } from "express";
import * as z from "zod/v4";
import CarsXE from "../../utils/carsxe.ts";
import { normalizePropertyName } from "../../utils/normalize.ts";
import { authenticate, getUser } from "../middleware/authenticate.ts";

const router = Router();

router.post(
  process.env.VITE_VEHICLE_SEARCH_API_ROUTE!,
  authenticate,
  async (req, res) => {
    const email = await getUser(req, res);
    if (!email) return res.status(401).send("User not authenticated");

    const parsedFormData = await VehicleSearchFormSchema.safeParseAsync(
      req.body,
    );
    if (!parsedFormData.success) {
      console.error(parseErrors(parsedFormData.error));
      return res.status(422).json({
        errors: parseErrors(parsedFormData.error),
      });
    }
    const search = parsedFormData.data;

    try {
      //   if ("vin" in search) {
      //     const resp = await axios.get(
      //       `${process.env.NHTSA_URL}/vehicles/DecodeVinExtended/${search.vin}?format=json`,
      //     );
      //     const data = Object.fromEntries(
      //       Array.from<Record<string, string | number | undefined>>(
      //         resp.data.Results,
      //       ).map((variable, i) => [
      //         normalizePropertyName(variable["Variable"]),
      //         variable["Value"],
      //       ]),
      //     );
      //     const parsed = await VehicleSchema.safeParseAsync({
      //       ...data,
      //       vin: search.vin,
      //     });
      //     if (!parsed.success) {
      //       return res.status(400).send("Unable to get vehicle specifications");
      //     }

      //     return res.status(200).json([parsed.data]);
      //   }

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
  },
);

export default router;
