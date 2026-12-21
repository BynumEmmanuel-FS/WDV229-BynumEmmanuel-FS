import cookieParser from "cookie-parser";
import cors from "cors";
import type { Express, Request, Response } from "express";
import express from "express";
import AuthRouter from "./routes/authentication.ts";
import MaintRouter from "./routes/maintenance.ts";
import SettingRouter from "./routes/settings.ts";
import VehicleRouter from "./routes/vehicle.ts";

const app: Express = express();
app.use(
  cors({
    origin: /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/,
    allowedHeaders: "Content-Type,Authorization",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.get("/", (_, res: Response) => {
  res.send("Ping Pong");
});

app.use(AuthRouter);
app.use(VehicleRouter);
// app.use(GarageRouter);
// app.use(MaintRouter);
// app.use(SettingRouter);

app.listen(process.env.VITE_API_PORT, () => {
  console.log(`Server Listening on at ${process.env.VITE_API_URL}...`);
});
