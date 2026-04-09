"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { WeekVolumePoint } from "@/lib/training-stats";

type Props = { data: WeekVolumePoint[] };

export function WeeklyVolumeChart({ data }: Props) {
  const chartData = data.map((d) => ({
    name: d.weekLabel,
    tonnage: Math.round(d.tonnageKg),
    sets: d.strengthSets,
  }));

  if (chartData.every((d) => d.tonnage === 0)) {
    return (
      <p className="text-sm text-neutral-500 py-8 text-center">
        Noch keine Kraft-Volumendaten in diesem Zeitraum (geloggte Sätze mit Gewicht und
        Wiederholungen).
      </p>
    );
  }

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis dataKey="name" tick={{ fill: "#a3a3a3", fontSize: 11 }} interval={0} />
          <YAxis
            tick={{ fill: "#a3a3a3", fontSize: 11 }}
            tickFormatter={(v) => `${v}`}
            width={44}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#171717",
              border: "1px solid #404040",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "#e5e5e5" }}
          />
          <Bar dataKey="tonnage" fill="#10b981" name="tonnage" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
