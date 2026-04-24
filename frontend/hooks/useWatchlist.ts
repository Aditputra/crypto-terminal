import { useEffect, useState } from "react";
import {
  getWatchlist,
  addWatchlist,
  deleteWatchlist,
} from "@/services/watchlist";

export interface WatchlistItem {
  id: number;
  symbol: string;
  userId: number;
}

export const useWatchlist = (userId?: number) => {
  const [data, setData] = useState<WatchlistItem[]>([]);

  const refresh = async () => {
    if (!userId) return;

    const res = await getWatchlist(userId);
    setData(res);
  };

  const add = async (symbol: string) => {
    if (!userId) return;

    await addWatchlist(userId, symbol);
    await refresh();
  };

  const remove = async (id: number) => {
    await deleteWatchlist(id);
    await refresh();
  };

  useEffect(() => {
    if (!userId) return;

    (async () => {
      try {
        const res = await getWatchlist(userId);
        setData(res);
      } catch (error) {
        console.error(error);
      }
    })();
  }, [userId]);

  return {
    data,
    add,
    remove,
    refresh,
  };
};
