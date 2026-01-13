"use client";

import React from "react";
import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
  Cell,
  ReferenceLine,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

interface BoxPlotData {
  retailer: string;
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  marketShare: number;
}

interface RetailerBoxPlotProps {
  data: BoxPlotData[];
  title?: string;
  description?: string;
  metric?: string;
  insight?: string;
  averageValue?: number;
}

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#6B7280"];

export function RetailerBoxPlot({
  data,
  title = "Discount by Retailer",
  description = "Price band distribution by retailer size",
  metric = "Discount %",
  insight,
  averageValue,
}: RetailerBoxPlotProps) {
  // Transform data for visualization
  const transformedData = data.map((d, idx) => ({
    ...d,
    boxBottom: d.q1,
    boxHeight: d.q3 - d.q1,
    whiskerBottom: d.min,
    whiskerTop: d.max,
    color: COLORS[idx % COLORS.length],
  }));

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ payload: BoxPlotData }>; label?: string }) => {
    if (active && payload && payload.length) {
      const point = data.find((d) => d.retailer === label);
      if (!point) return null;

      return (
        <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
          <p className="font-semibold text-slate-900 dark:text-white">{label}</p>
          <div className="mt-2 space-y-1 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Max:</span>
              <span className="font-medium">{point.max.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Q3:</span>
              <span className="font-medium">{point.q3.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between gap-4 text-blue-600 dark:text-blue-400">
              <span>Median:</span>
              <span className="font-bold">{point.median.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Q1:</span>
              <span className="font-medium">{point.q1.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Min:</span>
              <span className="font-medium">{point.min.toFixed(1)}%</span>
            </div>
            <div className="mt-2 pt-2 border-t dark:border-slate-700">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Market Share:</span>
                <span className="font-medium text-green-600">{point.marketShare.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  // Custom bar shape for box plot
  const BoxPlotBar = (props: {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    payload?: BoxPlotData & { color: string };
  }) => {
    const { x = 0, y = 0, width = 0, height = 0, payload } = props;
    if (!payload) return null;

    const barWidth = width * 0.6;
    const barX = x + (width - barWidth) / 2;

    // Calculate positions
    const yScale = height / (payload.q3 - payload.q1 || 1);
    const chartHeight = 350;
    const yMax = Math.max(...data.map(d => d.max));
    const yMin = Math.min(...data.map(d => d.min));
    const range = yMax - yMin;

    const getY = (value: number) => chartHeight - ((value - yMin) / range) * chartHeight;

    return (
      <g>
        {/* Whisker line */}
        <line
          x1={barX + barWidth / 2}
          y1={getY(payload.max)}
          x2={barX + barWidth / 2}
          y2={getY(payload.min)}
          stroke={payload.color}
          strokeWidth={1}
        />
        {/* Top whisker cap */}
        <line
          x1={barX + barWidth * 0.25}
          y1={getY(payload.max)}
          x2={barX + barWidth * 0.75}
          y2={getY(payload.max)}
          stroke={payload.color}
          strokeWidth={2}
        />
        {/* Bottom whisker cap */}
        <line
          x1={barX + barWidth * 0.25}
          y1={getY(payload.min)}
          x2={barX + barWidth * 0.75}
          y2={getY(payload.min)}
          stroke={payload.color}
          strokeWidth={2}
        />
        {/* Box */}
        <rect
          x={barX}
          y={getY(payload.q3)}
          width={barWidth}
          height={getY(payload.q1) - getY(payload.q3)}
          fill={payload.color}
          fillOpacity={0.3}
          stroke={payload.color}
          strokeWidth={2}
          rx={2}
        />
        {/* Median line */}
        <line
          x1={barX}
          y1={getY(payload.median)}
          x2={barX + barWidth}
          y2={getY(payload.median)}
          stroke={payload.color}
          strokeWidth={3}
        />
      </g>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart
            data={transformedData}
            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis
              dataKey="retailer"
              angle={-45}
              textAnchor="end"
              height={80}
              interval={0}
              tick={{ fill: '#64748b', fontSize: 11 }}
            />
            <YAxis
              tickFormatter={(value) => `${value}%`}
              label={{
                value: metric,
                angle: -90,
                position: "insideLeft",
                style: { textAnchor: 'middle', fill: '#64748b', fontSize: 12 }
              }}
              tick={{ fill: '#64748b', fontSize: 11 }}
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />

            {averageValue && (
              <ReferenceLine
                y={averageValue}
                stroke="#EF4444"
                strokeDasharray="5 5"
                label={{
                  value: `Avg: ${averageValue}%`,
                  position: "right",
                  fill: "#EF4444",
                  fontSize: 11,
                }}
              />
            )}

            {/* IQR Boxes */}
            <Bar
              dataKey="boxHeight"
              fill="#3B82F6"
              opacity={0.3}
              radius={[4, 4, 0, 0]}
            >
              {transformedData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.3} stroke={entry.color} strokeWidth={2} />
              ))}
            </Bar>

            {/* Median line */}
            <Line
              type="monotone"
              dataKey="median"
              stroke="#1E40AF"
              strokeWidth={2}
              dot={{ fill: "#1E40AF", r: 5, strokeWidth: 2, stroke: "#fff" }}
              name="Median"
            />
          </ComposedChart>
        </ResponsiveContainer>

        {/* Market Share Legend */}
        <div className="mt-4 flex flex-wrap gap-3 border-t pt-4 dark:border-slate-700">
          {data.map((d, idx) => (
            <div key={d.retailer} className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded"
                style={{ backgroundColor: COLORS[idx % COLORS.length] }}
              />
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {d.retailer}: {d.marketShare}%
              </span>
            </div>
          ))}
        </div>

        {insight && (
          <div className="mt-4 rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-2">
              <Lightbulb className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
              <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                {insight}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
