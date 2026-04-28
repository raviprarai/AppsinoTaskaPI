import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import routes from "./routes/index.js";

 import { errorHandler } from "../validation/errorHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(cors());

app.use((req, res, next) => {
  console.log("Request URL:", req.method, req.url);
  next();
});
app.get("/test", (req, res) => {
  res.send("🚀  Backend is Running!");
});
 app.use("/api/v1", routes);


 app.use(errorHandler);

export default app;
