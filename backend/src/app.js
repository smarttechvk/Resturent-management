import express from "express";
import cors from "cors";
import { menuRouter } from "./routes/menu.route.js";
import { authRouter } from "./routes/auth.route.js";

const app = express();

// CORS configuration
app.use(
  cors({
    origin: "http://localhost:3001",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

app.use("/v1/menu", menuRouter);

app.use("/api/v1/auth", authRouter);

export { app };
