import { createAlert, getAlerts } from "../services/alert.service.js";

export const addAlert = async (req, res, next) => {
  try {
    res.json(await createAlert(req.body));
  } catch (err) {
    next(err);
  }
};

export const fetchAlerts = async (req, res, next) => {
  try {
    res.json(await getAlerts(req.query.userId));
  } catch (err) {
    next(err);
  }
};
