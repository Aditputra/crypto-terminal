import axios from "axios";
import { prisma } from "../config/db.js";

const KEY = process.env.COINGECKO_API_KEY;

export const checkAlerts = async () => {
  const alerts = await prisma.alert.findMany({
    where: { triggered: false },
  });

  for (const a of alerts) {
    const res = await axios.get(
      "https://api.coingecko.com/api/v3/simple/price",
      {
        params: {
          ids: a.symbol,
          vs_currencies: "usd",
          x_cg_demo_api_key: KEY,
        },
      },
    );

    const price = res.data[a.symbol].usd;

    if (
      (a.condition === "above" && price >= a.targetPrice) ||
      (a.condition === "below" && price <= a.targetPrice)
    ) {
      await prisma.alert.update({
        where: { id: a.id },
        data: { triggered: true },
      });
    }
  }
};
