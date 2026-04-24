import { useEffect, useState } from "react";
import { getAlerts, createAlert } from "@/services/alert";

export interface AlertItem {
  id: number;
  symbol: string;
  targetPrice: number;
  condition: "above" | "below";
  triggered: boolean;
  userId: number;
}

export const useAlert = (userId?: number) => {
  const [data, setData] = useState<AlertItem[]>([]);

  const refresh = async () => {
    if (!userId) return;

    try {
      const res = await getAlerts(userId);
      setData(res);
    } catch (error) {
      console.error("Load alerts failed:", error);
    }
  };

  const add = async (payload: {
    userId: number;
    symbol: string;
    targetPrice: number;
    condition: "above" | "below";
  }) => {
    try {
      await createAlert(payload);
      await refresh();
    } catch (error) {
      console.error("Add alert failed:", error);
    }
  };

  useEffect(() => {
    if (!userId) return;

    (async () => {
      try {
        const res = await getAlerts(userId);
        setData(res);
      } catch (error) {
        console.error(error);
      }
    })();
  }, [userId]);

  return {
    data,
    add,
    refresh,
  };
};
