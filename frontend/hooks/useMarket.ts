"use client";

import { useEffect, useRef, useState } from "react";

import { getMarket } from "@/services/market";
import { Coin } from "@/types/coin";

export const useMarket = () => {
  const [data, setData] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const refresh = async () => {
    try {
      const res = await getMarket();
      setData(res);
    } catch (error) {
      console.error("Market fetch failed:", error);
    }
  };

  useEffect(() => {
    let mounted = true;
    const fetchInitial = async () => {
      try {
        const res = await getMarket();

        if (mounted) {
          setData(res);
          setLoading(false);
        }
      } catch (error) {
        console.error(error);

        if (mounted) setLoading(false);
      }
    };

    fetchInitial();

    intervalRef.current = setInterval(() => {
      refresh();
    }, 5000);

    return () => {
      mounted = false;

      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return {
    data,
    loading,
    refresh,
  };
};
