import express from "express";
import {
  fetchWatchlist,
  createWatchlist,
  removeWatchlist,
} from "../controllers/watchlist.controller.js";

const router = express.Router();

router.get("/", fetchWatchlist);
router.post("/", createWatchlist);
router.delete("/:id", removeWatchlist);

export default router;
