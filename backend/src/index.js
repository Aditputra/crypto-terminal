import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes.js";
import watchlistRoutes from "./routes/watchlist.routes.js";
import marketRoutes from "./routes/market.routes.js";
import alertRoutes from "./routes/alert.routes.js";
import { checkAlerts } from "./jobs/alert.job.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/watchlist", watchlistRoutes);
app.use("/api/market", marketRoutes);
app.use("/api/alerts", alertRoutes);

app.get("/", (req, res) => {
  res.send("API running");
});

// background job
setInterval(checkAlerts, 10000);

// global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

app.listen(5000, () => {
  console.log("Server running on 5000");
});
