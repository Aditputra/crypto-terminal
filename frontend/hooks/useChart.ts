"use client";

import { useEffect, useRef, useState } from "react";
import { getChart } from "@/services/chart";
import { ChartPoint } from "@/types/chart";

export const useChart = (symbol: string) => {
  const [data, setData] = useState<ChartPoint[]>([]);
  const [loading, setLoading] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const refresh = async () => {
    if (!symbol) return;

    try {
      const res = await getChart(symbol);
      setData(res);
    } catch (error) {
      console.error("Chart fetch failed:", error);
    }
  };

  useEffect(() => {
    if (!symbol) return;

    let mounted = true;
    const fetchInitial = async () => {
      try {
        setLoading(true);
        const res = await getChart(symbol);
        if (mounted) setData(res);
      } catch (error) {
        console.error(error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchInitial();

    intervalRef.current = setInterval(() => {
      refresh();
    }, 10000);

    return () => {
      mounted = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [symbol]);

  return {
    data,
    loading,
    refresh,
  };
};
