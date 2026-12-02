import cors from "cors";
import express from "express";
import type { Express, Request, Response } from "express";

const app: Express = express();
app.use(
  cors({
    origin: ["http://localhost:5173"],
  }),
);
const PORT: number = 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("Ping Pong");
});

app.listen(PORT, () => {
  console.log(`Server Listening on Port ${PORT}...`);
});
