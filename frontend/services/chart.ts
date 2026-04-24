import { api } from "./api";

export const getChart = (symbol: string) =>
  api.get(`/market/chart/${symbol}?days=7`).then((r) => r.data);
