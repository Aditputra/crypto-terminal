"use client";

import Image from "next/image";
import { Coin } from "@/types/coin";

interface MarketCardProps {
  coin: Coin;
  onAdd: (symbol: string) => void;
  onChart: (symbol: string) => void;
  onAlert: (coin: Coin) => void;
}

export default function MarketCard({
  coin,
  onAdd,
  onChart,
  onAlert,
}: MarketCardProps) {
  const up = coin.price_change_percentage_24h >= 0;

  return (
    <div className="bg-zinc-800 rounded-2xl p-4 border border-zinc-700 hover:border-zinc-500 transition">
      <div className="flex items-center gap-3 mb-4">
        <Image
          src={coin.image}
          alt={coin.name}
          width={40}
          height={40}
          className="rounded-full"
        />

        <div className="flex-1 min-w-0">
          <div className="font-semibold truncate">{coin.name}</div>
          <div className="text-xs uppercase text-zinc-400">{coin.symbol}</div>
        </div>

        <div className="text-xs text-zinc-500">#{coin.market_cap_rank}</div>
      </div>

      <div className="text-2xl font-bold">
        ${coin.current_price.toLocaleString()}
      </div>

      <div className={`text-sm mt-1 ${up ? "text-green-400" : "text-red-400"}`}>
        {up ? "+" : ""}
        {coin.price_change_percentage_24h.toFixed(2)}%
      </div>

      <div className="grid grid-cols-3 gap-2 mt-5">
        <button
          onClick={() => onAdd(coin.id)}
          className="bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-sm"
        >
          Add
        </button>

        <button
          onClick={() => onChart(coin.id)}
          className="bg-zinc-700 hover:bg-zinc-600 py-2 rounded-lg text-sm"
        >
          Chart
        </button>

        <button
          onClick={() => onAlert(coin)}
          className="bg-green-600 hover:bg-green-700 py-2 rounded-lg text-sm"
        >
          Alert
        </button>
      </div>
    </div>
  );
}
