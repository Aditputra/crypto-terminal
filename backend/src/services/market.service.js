import axios from "axios";

const BASE = "https://api.coingecko.com/api/v3";
const KEY = process.env.COINGECKO_API_KEY;

export const getMarket = async () => {
  const res = await axios.get(`${BASE}/coins/markets`, {
    params: {
      vs_currency: "usd",
      per_page: 10,
      x_cg_demo_api_key: KEY,
    },
    timeout: 5000,
  });

  return res.data;
};

export const getChart = async (symbol) => {
  const res = await axios.get(`${BASE}/coins/${symbol}/market_chart`, {
    params: {
      vs_currency: "usd",
      days: 7,
      x_cg_demo_api_key: KEY,
    },
    timeout: 5000,
  });

  return res.data.prices.map((p) => ({
    time: new Date(p[0]).toLocaleDateString(),
    price: p[1],
  }));
};
