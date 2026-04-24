"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { ChartPoint } from "@/types/chart";

interface PriceChartProps {
  data: ChartPoint[];
}

export default function PriceChart({ data }: PriceChartProps) {
  if (!data.length) return null;

  return (
    <ResponsiveContainer width="100%" height={360}>
      <LineChart
        data={data}
        margin={{
          top: 30,
          right: 20,
          left: 10,
          bottom: 10,
        }}
      >
        <CartesianGrid stroke="#27272a" vertical={false} />
        <XAxis dataKey="time" stroke="#71717a" />
        <YAxis stroke="#71717a" />
        <Tooltip />
        <Line dataKey="price" stroke="#22c55e" strokeWidth={3} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
