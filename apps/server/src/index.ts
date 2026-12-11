import cors from "cors";
import express from "express";
import cookieParser from "cookie-parser";
import type { Express, Request, Response } from "express";
import AuthRouter from "./routes/authenticate.ts";

const app: Express = express();
app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.get("/", (_, res: Response) => {
  res.send("Ping Pong");
});

app.use(AuthRouter);

app.listen(process.env.VITE_API_PORT, () => {
  console.log(`Server Listening on at ${process.env.VITE_API_URL}...`);
});
