import express from "express";
import { addAlert, fetchAlerts } from "../controllers/alert.controller.js";

const router = express.Router();

router.post("/", addAlert);
router.get("/", fetchAlerts);

export default router;
