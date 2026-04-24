import { api } from "./api";
import { AlertItem, CreateAlertPayload } from "@/types/alert";

export const getAlerts = async (userId: number): Promise<AlertItem[]> => {
  const res = await api.get(`/alerts?userId=${userId}`);
  return res.data;
};

export const createAlert = async (
  payload: CreateAlertPayload,
): Promise<AlertItem> => {
  const res = await api.post("/alerts", payload);
  return res.data;
};
