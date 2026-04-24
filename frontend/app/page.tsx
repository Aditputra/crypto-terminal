"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useMarket } from "@/hooks/useMarket";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useChart } from "@/hooks/useChart";
import { useAlert } from "@/hooks/useAlert";

import MarketCard from "@/components/MarketCard";
import PriceChart from "@/components/PriceChart";

import { AlertCondition } from "@/types/alert";
import { Coin } from "@/types/coin";
import { User } from "@/types/user";

export default function Page() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === "undefined") return null;
    const u = localStorage.getItem("user");
    return u ? JSON.parse(u) : null;
  });
  const [selected, setSelected] = useState("");
  const [alertSymbol, setAlertSymbol] = useState("bitcoin");
  const [alertPrice, setAlertPrice] = useState("");
  const [alertCondition, setAlertCondition] = useState<AlertCondition>("above");

  const { data: market, loading } = useMarket();
  const { data: watchlist, add, remove } = useWatchlist(user?.id);
  const { data: chart, loading: chartLoading } = useChart(selected);
  const { data: alerts, add: addAlert } = useAlert(user?.id);

  const requireLogin = () => router.push("/login");

  const handleAdd = (symbol: string) => {
    if (!user) return requireLogin();
    add(symbol);
  };

  const handleQuickAlert = (coin: Coin) => {
    if (!user) return requireLogin();

    setAlertSymbol(coin.id);
    setAlertPrice(String(Math.round(coin.current_price * 1.03))); // +3%
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Crypto Terminal</h1>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-zinc-400">{user.email}</span>

            <button
              onClick={() => {
                localStorage.removeItem("user");
                setUser(null);
                router.refresh();
              }}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm"
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => router.push("/login")}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
          >
            Login
          </button>
        )}
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <h2 className="text-xl font-semibold mb-4">Market</h2>

            {loading && <p className="text-zinc-400">Loading market...</p>}

            <div className="grid grid-cols-2 gap-4">
              {market.map((coin) => (
                <MarketCard
                  key={coin.id}
                  coin={coin}
                  onAdd={handleAdd}
                  onChart={setSelected}
                  onAlert={handleQuickAlert}
                />
              ))}
            </div>
          </div>

          {selected && (
            <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">{selected}</h2>

                {chartLoading && (
                  <span className="text-sm text-zinc-400">Updating...</span>
                )}
              </div>

              {chartLoading && chart.length === 0 ? (
                <div className="h-90 flex items-center justify-center text-zinc-500">
                  Loading chart...
                </div>
              ) : (
                <PriceChart data={chart} />
              )}
            </div>
          )}
        </div>

        <div className="col-span-4 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <h2 className="text-xl font-semibold mb-4">Watchlist</h2>

            {!user && (
              <p className="text-zinc-400 text-sm">Login to save watchlist</p>
            )}

            {user &&
              watchlist.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between mb-2 bg-zinc-800 p-3 rounded-lg"
                >
                  <span>{item.symbol}</span>

                  <button
                    onClick={() => remove(item.id)}
                    className="text-red-400 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <h2 className="text-xl font-semibold mb-4">Alerts</h2>

            {!user && (
              <p className="text-zinc-400 text-sm">Login to create alerts</p>
            )}

            {user && (
              <>
                <div className="space-y-3 mb-5">
                  <input
                    value={alertSymbol}
                    readOnly
                    placeholder="Select coin from Market"
                    className="w-full p-3 rounded-lg bg-zinc-800 text-white"
                  />

                  <select
                    value={alertCondition}
                    onChange={(e) =>
                      setAlertCondition(e.target.value as AlertCondition)
                    }
                    className="w-full p-3 rounded-lg bg-zinc-800 text-white"
                  >
                    <option value="above">Above</option>
                    <option value="below">Below</option>
                  </select>

                  <input
                    type="number"
                    placeholder="Target price"
                    value={alertPrice}
                    onChange={(e) => setAlertPrice(e.target.value)}
                    className="w-full p-3 rounded-lg bg-white text-black"
                  />

                  <button
                    onClick={() => {
                      if (!alertSymbol) return alert("Choose coin first");

                      addAlert({
                        userId: user.id,
                        symbol: alertSymbol,
                        targetPrice: Number(alertPrice),
                        condition: alertCondition,
                      });

                      setAlertPrice("");
                    }}
                    className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-lg"
                  >
                    Create Alert
                  </button>
                </div>

                <div className="space-y-2">
                  {alerts.map((a) => (
                    <div key={a.id} className="bg-zinc-800 p-3 rounded-lg">
                      <div className="font-medium capitalize">{a.symbol}</div>

                      <div className="text-sm text-zinc-400">
                        {a.condition} ${Number(a.targetPrice).toLocaleString()}
                      </div>

                      <div className="text-sm mt-1">
                        {a.triggered ? (
                          <span className="text-green-400">Triggered</span>
                        ) : (
                          <span className="text-yellow-400">Waiting</span>
                        )}
                      </div>
                    </div>
                  ))}

                  {alerts.length === 0 && (
                    <p className="text-sm text-zinc-500">No alerts yet</p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
