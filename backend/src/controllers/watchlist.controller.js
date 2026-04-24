import {
  getWatchlist,
  addWatchlist,
  deleteWatchlist,
} from "../services/watchlist.service.js";

export const fetchWatchlist = async (req, res, next) => {
  try {
    const data = await getWatchlist(req.query.userId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const createWatchlist = async (req, res, next) => {
  try {
    const data = await addWatchlist(req.body.userId, req.body.symbol);
    res.json(data);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(400).json({ error: "Duplicate" });
    }
    next(err);
  }
};

export const removeWatchlist = async (req, res, next) => {
  try {
    await deleteWatchlist(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};
