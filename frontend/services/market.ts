import { api } from "./api";

export const getMarket = async () => {
  const res = await api.get("/market");
  return res.data;
};
