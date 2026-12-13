import { Router } from "express";
import { authenticate, getUser } from "../middleware/authenticate.ts";
import {
  VehicleSchema,
  VehicleSearchFormSchema,
} from "@repo/shared/schemas/vehicles.ts";
import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
import axios, { AxiosError } from "axios";
import { normalizePropertyName } from "../../utils/normalize.ts";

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
      return res.status(422).json({
        errors: parseErrors(parsedFormData.error),
      });
    }
    const search = parsedFormData.data;

    try {
      if ("vin" in search) {
        const resp = await axios.get(
          `${process.env.NHTSA_URL}/vehicles/DecodeVinExtended/${search.vin}?format=json`,
        );
        const data = Object.fromEntries(
          Array.from<Record<string, string | number | undefined>>(
            resp.data.Results,
          ).map((variable, i) => [
            normalizePropertyName(variable["Variable"]),
            variable["Value"],
          ]),
        );
        const parsed = await VehicleSchema.safeParseAsync({
          ...data,
          vin: search.vin,
        });
        if (!parsed.success) {
          return res.status(400).send("Unable to get vehicle specifications");
        }

        return res.status(200).json([parsed.data]);
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        console.error({ code: error.code, message: error.response?.data });
      }
      console.error(error);
    }
  },
);

export default router;
