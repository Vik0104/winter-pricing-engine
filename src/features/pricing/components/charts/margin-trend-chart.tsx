"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  ComposedChart,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface MarginDataPoint {
  period: string;
  sellIn: number;
  sellOut: number;
  margin: number;
}

interface MarginTrendChartProps {
  data: MarginDataPoint[];
  title?: string;
  product?: string;
  channel?: string;
  avgMargin?: number;
  marginTrend?: number;
  gapVariance?: number;
}

export function MarginTrendChart({
  data,
  title = "Channel Margin Over Time",
  product = "All Products",
  channel = "All Channels",
  avgMargin = 0,
  marginTrend = 0,
  gapVariance = 0,
}: MarginTrendChartProps) {
  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const sellIn = payload.find((p) => p.dataKey === "sellIn")?.value || 0;
      const sellOut = payload.find((p) => p.dataKey === "sellOut")?.value || 0;
      const margin = sellOut - sellIn;

      return (
        <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
          <p className="font-semibold text-slate-900 dark:text-white">{label}</p>
          <div className="mt-2 space-y-1">
            <p className="text-sm flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-blue-500" />
              Sell-Out: <span className="font-medium">{sellOut.toLocaleString()} USD/Lt</span>
            </p>
            <p className="text-sm flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
              Sell-In: <span className="font-medium">{sellIn.toLocaleString()} USD/Lt</span>
            </p>
            <p className="mt-2 border-t pt-2 font-medium text-slate-900 dark:text-white">
              Margin: <span className="text-green-600">+{margin.toLocaleString()} USD/Lt</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  const getTrendIcon = (value: number) => {
    if (value > 0) return TrendingUp;
    if (value < 0) return TrendingDown;
    return Minus;
  };

  const getTrendColor = (value: number, positive: boolean = true) => {
    if (value === 0) return "text-slate-500";
    const isGood = positive ? value > 0 : value < 0;
    return isGood ? "text-green-600" : "text-red-600";
  };

  const MarginTrendIcon = getTrendIcon(marginTrend);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{product} • {channel}</CardDescription>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-blue-500" />
              <span className="text-sm text-slate-600 dark:text-slate-400">Sell-Out</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-green-500" />
              <span className="text-sm text-slate-600 dark:text-slate-400">Sell-In</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <defs>
              <linearGradient id="marginGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#10B981" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis
              dataKey="period"
              tick={{ fill: '#64748b', fontSize: 11 }}
            />
            <YAxis
              tickFormatter={(value) => value.toLocaleString()}
              label={{
                value: "USD/Lt",
                angle: -90,
                position: "insideLeft",
                style: { textAnchor: 'middle', fill: '#64748b', fontSize: 12 }
              }}
              tick={{ fill: '#64748b', fontSize: 11 }}
            />
            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="sellOut"
              stroke="transparent"
              fill="url(#marginGradient)"
            />

            <Line
              type="monotone"
              dataKey="sellOut"
              stroke="#3B82F6"
              strokeWidth={2}
              dot={{ fill: "#3B82F6", r: 4 }}
              name="Sell-Out Price"
            />
            <Line
              type="monotone"
              dataKey="sellIn"
              stroke="#10B981"
              strokeWidth={2}
              dot={{ fill: "#10B981", r: 4 }}
              name="Sell-In Price"
            />
          </ComposedChart>
        </ResponsiveContainer>

        {/* Margin Summary */}
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
            <p className="text-xs text-slate-500">Avg Margin</p>
            <p className="text-lg font-semibold text-green-600">
              +{avgMargin.toLocaleString()} USD/Lt
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
            <p className="text-xs text-slate-500">Margin Trend</p>
            <div className="flex items-center gap-1">
              <MarginTrendIcon className={cn("h-4 w-4", getTrendColor(marginTrend))} />
              <p className={cn("text-lg font-semibold", getTrendColor(marginTrend))}>
                {marginTrend > 0 ? "+" : ""}{marginTrend}%
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
            <p className="text-xs text-slate-500">Gap Variance</p>
            <p className="text-lg font-semibold text-amber-600">
              ±{gapVariance} USD
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
