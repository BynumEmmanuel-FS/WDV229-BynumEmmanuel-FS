import { Router } from "express";
import { authenticate, getUser } from "../middleware/authenticate.ts";
import { VehicleSearchFormSchema } from "@repo/shared/schemas/vehicles.ts";
import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";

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

    if ("vin" in search) {
      const response = await fetch(
        `${process.env.NHTSA_URL}/vehicles/DecodeVin/${search.vin}`,
      );
      console.log(response);
    }
  },
);
