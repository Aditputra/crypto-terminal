import { api } from "./api";

export const getWatchlist = (userId: number) =>
  api.get(`/watchlist?userId=${userId}`).then((r) => r.data);

export const addWatchlist = (userId: number, symbol: string) =>
  api.post("/watchlist", { userId, symbol });

export const deleteWatchlist = (id: number) => api.delete(`/watchlist/${id}`);
