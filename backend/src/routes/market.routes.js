import express from "express";
import { market, chart } from "../controllers/market.controller.js";

const router = express.Router();

router.get("/", market);
router.get("/chart/:symbol", chart);

export default router;
