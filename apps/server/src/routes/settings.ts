import express, { type Request, type Response } from "express";

const router = express.Router();

router.put(
  process.env.VITE_USERNAME_SETTING_API_ROUTE!,
  async (req: Request, res: Response) => {},
);
