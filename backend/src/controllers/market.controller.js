import { getMarket, getChart } from "../services/market.service.js";

export const market = async (req, res, next) => {
  try {
    res.json(await getMarket());
  } catch (err) {
    next(err);
  }
};

export const chart = async (req, res, next) => {
  try {
    res.json(await getChart(req.params.symbol));
  } catch (err) {
    next(err);
  }
};
