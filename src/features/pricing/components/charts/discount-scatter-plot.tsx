"use client";

import React from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  ZAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

interface DiscountDataPoint {
  clientId: string;
  clientName: string;
  segment: string;
  discount: number;
  sales: number;
  volume: number;
}

interface DiscountScatterPlotProps {
  data: DiscountDataPoint[];
  averageDiscount?: number;
  title?: string;
  description?: string;
  insight?: string;
}

const SEGMENT_COLORS: Record<string, string> = {
  "Segment 1": "#3B82F6",
  "Segment 2": "#10B981",
  "Segment 3": "#F59E0B",
  "Segment 4": "#EF4444",
};

export function DiscountScatterPlot({
  data,
  averageDiscount = 6,
  title = "Discount Variance Analysis",
  description = "Client discount distribution by sales volume",
  insight,
}: DiscountScatterPlotProps) {
  const segments = [...new Set(data.map((d) => d.segment))];

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: DiscountDataPoint }> }) => {
    if (active && payload && payload.length) {
      const point = payload[0].payload;
      return (
        <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
          <p className="font-semibold text-slate-900 dark:text-white">{point.clientName}</p>
          <p className="text-sm text-slate-500">
            Segment: {point.segment}
          </p>
          <div className="mt-2 space-y-1">
            <p className="text-sm">
              Discount: <span className="font-medium text-blue-600">{point.discount.toFixed(1)}%</span>
            </p>
            <p className="text-sm">
              Sales: <span className="font-medium">${(point.sales / 1000000).toFixed(1)}M</span>
            </p>
            <p className="text-sm">
              Volume: <span className="font-medium">{point.volume.toLocaleString()}</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 60, left: 60 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis
              type="number"
              dataKey="sales"
              name="Sales"
              tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
              label={{
                value: "Sales (USD M)",
                position: "bottom",
                offset: 40,
                style: { textAnchor: 'middle', fill: '#64748b', fontSize: 12 }
              }}
              tick={{ fill: '#64748b', fontSize: 11 }}
            />
            <YAxis
              type="number"
              dataKey="discount"
              name="Discount"
              tickFormatter={(value) => `${value}%`}
              label={{
                value: "Discount %",
                angle: -90,
                position: "insideLeft",
                offset: -40,
                style: { textAnchor: 'middle', fill: '#64748b', fontSize: 12 }
              }}
              tick={{ fill: '#64748b', fontSize: 11 }}
            />
            <ZAxis type="number" dataKey="volume" range={[50, 400]} />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              height={36}
              wrapperStyle={{ paddingBottom: 10 }}
            />
            <ReferenceLine
              y={averageDiscount}
              stroke="#EF4444"
              strokeDasharray="5 5"
              label={{
                value: `Avg: ${averageDiscount}%`,
                position: "right",
                fill: "#EF4444",
                fontSize: 11,
              }}
            />
            {segments.map((segment) => (
              <Scatter
                key={segment}
                name={segment}
                data={data.filter((d) => d.segment === segment)}
                fill={SEGMENT_COLORS[segment] || "#6B7280"}
              />
            ))}
          </ScatterChart>
        </ResponsiveContainer>

        {insight && (
          <div className="mt-4 rounded-lg bg-amber-50 p-4 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <div className="flex items-start gap-2">
              <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
              <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
                {insight}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
