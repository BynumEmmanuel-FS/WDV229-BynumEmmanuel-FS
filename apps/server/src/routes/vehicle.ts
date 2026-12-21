import { parseErrors } from "@repo/shared/schemas/utils/error-parser.ts";
import { SpecsData } from "@repo/shared/schemas/vehicle/carsxe.ts";
import {
  GetGarageMaintRoute,
  GetGarageRoute,
  GetGarageSpecsRoute,
  PostGarageMaintRoute,
  PostGarageRoute,
  SearchVehicleRoute,
} from "@repo/shared/schemas/vehicle/routes.ts";
import { CarsXEYearMakeModelResponseSchema } from "@repo/shared/schemas/vehicles/carsxe.ts";
import axios, { AxiosError } from "axios";
import { Router } from "express";
import { MongoError } from "mongodb";
import z, { ZodError } from "zod/v4";
import { Garage, Maintenance, Vehicles } from "../database/app.ts";
import { authCookie, authenticate } from "../middleware/authenticate.ts";

const router = Router().use(authenticate);

router
  .route(process.env.VITE_GARAGE_VEHICLE_ROUTE!)
  .get(async (req, res) => {
    const { email } = await authCookie(req, res);

    try {
      const garage = (await Garage.find({ owner: email }).toArray()).map(
        ({ vin }) => vin,
      );
      console.log({ garage });
      return res
        .status(200)
        .json(await GetGarageRoute.output.parseAsync(garage));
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
      const { vin } = await PostGarageRoute.input.parseAsync(req.body);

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

      return res.status(201).json(
        await PostGarageRoute.output.parseAsync({
          message: "Vehicle Added",
          garage: await Garage.find({ owner: email }).toArray(),
        }),
      );
    } catch (error: unknown) {
      if (error instanceof MongoError) {
        return res.status(503).send("Database Service Unavailable");
      } else if (error instanceof ZodError) {
        if (error.issues.some((val) => val.path.includes("vin"))) {
          return res.status(500).send("Invalid VIN");
        } else {
          return res.status(500).send("Corrupted Garage Data");
        }
      }
    }
  });

router.get(process.env.VITE_GARAGE_SPECS_ROUTE!, async (req, res) => {
  const { email } = await authCookie(req, res);

  try {
    const vehicles = await Garage.find({ owner: email }).toArray();
    const specs: z.infer<typeof GetGarageSpecsRoute.output> = [];
    for (const vehicle of vehicles) {
      const spec = await Vehicles.find({ vin: vehicle.vin }).toArray();
      specs.push(...spec);
    }

    return res
      .status(200)
      .json(await GetGarageSpecsRoute.output.parseAsync(specs));
  } catch (error: unknown) {
    if (error instanceof MongoError) {
      return res.status(503).send("Database Service Unavailable");
    } else if (error instanceof ZodError) {
      return res.status(500).send("Vehicle Spec Data Corrupted");
    }
  }
});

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
      } else if (error instanceof ZodError) {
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
      } else if (error instanceof ZodError) {
        return res.status(500).send("Maintenance Data Corrupted");
      }
    }
  });

router.route(process.env.VITE_VEHICLE_SEARCH_ROUTE!).post(async (req, res) => {
  try {
    const search = await SearchVehicleRoute.input.parseAsync(req.body);

    if ("vin" in search) {
      const resp = await axios.get(`${process.env.CARS_XE_API_URL}/specs`, {
        params: {
          key: process.env.CARS_XE_API_KEY,
          vin: search.vin,
        },
      });

      return res
        .status(200)
        .json(await SearchVehicleRoute.output.parseAsync(resp.data));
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
      const parsed = resp.data.trimOptions.map(
        (data: Record<"year" | "make" | "model" | "name", string>) => ({
          attributes: {
            year: data.year,
            make: data.make,
            model: data.model,
            trim: data.name,
          },
          record: {},
          equipment: {},
          colors: [],
        }),
      );
      console.log(parsed);

      return res
        .status(200)
        .json(await SearchVehicleRoute.output.parseAsync(parsed));
    }
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      res.status(500).send("CarsXE Server Failure");
    } else if (error instanceof ZodError) {
      res.status(406).send("Corrupted Vehicle Specification Data");
    }
    // console.error(error);
  }
});

export default router;
