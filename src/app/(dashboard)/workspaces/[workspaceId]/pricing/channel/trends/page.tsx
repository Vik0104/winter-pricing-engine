"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { MarginTrendChart } from "@/features/pricing/components/charts/margin-trend-chart";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Filter,
  Download,
} from "lucide-react";

import { channelMarginData } from "@/features/pricing/data/mock-data";

export default function ChannelMarginTrendsPage() {
  const [selectedChannel, setSelectedChannel] = useState<string>("Modern Trade");
  const [selectedProduct, setSelectedProduct] = useState<string>("Cristal");

  // Get current channel data
  const currentData = channelMarginData.find(
    (d) => d.channel === selectedChannel && d.product === selectedProduct
  ) || channelMarginData[0];

  // Calculate trends
  const data = currentData.data;
  const firstMargin = data[0]?.margin || 0;
  const lastMargin = data[data.length - 1]?.margin || 0;
  const marginChange = ((lastMargin - firstMargin) / firstMargin) * 100;

  const firstSellIn = data[0]?.sellIn || 0;
  const lastSellIn = data[data.length - 1]?.sellIn || 0;
  const sellInChange = ((lastSellIn - firstSellIn) / firstSellIn) * 100;

  const firstSellOut = data[0]?.sellOut || 0;
  const lastSellOut = data[data.length - 1]?.sellOut || 0;
  const sellOutChange = ((lastSellOut - firstSellOut) / firstSellOut) * 100;

  // Margin percentage trend data
  const marginPercentData = data.map((d) => ({
    period: d.period,
    marginPercent: d.marginPercent,
    margin: d.margin,
  }));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Margin Trends Over Time
          </h1>
          <p className="mt-1 text-slate-500">
            Track sell-in and sell-out price evolution and margin performance
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-4 py-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Filters:</span>
          </div>
          <Select value={selectedChannel} onValueChange={setSelectedChannel}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Channel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Modern Trade">Modern Trade</SelectItem>
              <SelectItem value="Traditional">Traditional</SelectItem>
              <SelectItem value="Wholesale">Wholesale</SelectItem>
              <SelectItem value="E-commerce">E-commerce</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedProduct} onValueChange={setSelectedProduct}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Product" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Cristal">Cristal</SelectItem>
              <SelectItem value="Escudo">Escudo</SelectItem>
              <SelectItem value="Heineken">Heineken</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Trend KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Margin Change"
          value={marginChange.toFixed(1)}
          unit="%"
          change={marginChange}
          changeLabel="period change"
          trend={marginChange > 0 ? "up" : "down"}
          trendPositive={marginChange > 0}
          icon={marginChange > 0 ? TrendingUp : TrendingDown}
        />
        <KPICard
          title="Sell-Out Change"
          value={sellOutChange.toFixed(1)}
          unit="%"
          change={sellOutChange}
          changeLabel="period change"
          trend={sellOutChange > 0 ? "up" : "down"}
          trendPositive={sellOutChange > 0}
          icon={TrendingUp}
        />
        <KPICard
          title="Sell-In Change"
          value={sellInChange.toFixed(1)}
          unit="%"
          change={sellInChange}
          changeLabel="period change"
          trend={sellInChange > 0 ? "up" : "down"}
          trendPositive={sellInChange < sellOutChange}
          icon={TrendingUp}
        />
        <KPICard
          title="Current Margin"
          value={lastMargin.toLocaleString()}
          unit="USD/Lt"
          icon={DollarSign}
        />
      </div>

      {/* Main Trend Chart */}
      <MarginTrendChart
        data={currentData.data}
        title={`${selectedProduct} - ${selectedChannel} Margin Trend`}
        product={selectedProduct}
        channel={selectedChannel}
        avgMargin={currentData.avgMargin}
        marginTrend={currentData.marginTrend}
        gapVariance={currentData.gapVariance}
      />

      {/* Margin Percentage Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Margin Percentage Trend</CardTitle>
          <CardDescription>Track margin as percentage of sell-out price</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={marginPercentData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis
                dataKey="period"
                tick={{ fill: '#64748b', fontSize: 11 }}
              />
              <YAxis
                tickFormatter={(value) => `${value}%`}
                tick={{ fill: '#64748b', fontSize: 11 }}
                domain={['auto', 'auto']}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
                        <p className="font-semibold">{label}</p>
                        <div className="mt-2 space-y-1 text-sm">
                          <p>Margin %: {payload[0]?.value?.toFixed(1)}%</p>
                          <p>Margin: {payload[0]?.payload?.margin?.toLocaleString()} USD/Lt</p>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="marginPercent"
                name="Margin %"
                stroke="#8B5CF6"
                strokeWidth={2}
                dot={{ fill: "#8B5CF6", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Period Detail Table */}
      <Card>
        <CardHeader>
          <CardTitle>Period Detail</CardTitle>
          <CardDescription>Monthly pricing and margin data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-slate-700">
                  <th className="pb-3 text-left text-sm font-medium text-slate-500">Period</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Sell-In</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Sell-Out</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Margin</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Margin %</th>
                  <th className="pb-3 text-right text-sm font-medium text-slate-500">Volume (Lt)</th>
                </tr>
              </thead>
              <tbody>
                {data.map((period, idx) => {
                  const prevMargin = idx > 0 ? data[idx - 1].margin : period.margin;
                  const marginDiff = period.margin - prevMargin;

                  return (
                    <tr key={period.period} className="border-b dark:border-slate-700 last:border-0">
                      <td className="py-3 font-medium text-slate-900 dark:text-white">
                        {period.period}
                      </td>
                      <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                        {period.sellIn.toLocaleString()} USD/Lt
                      </td>
                      <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                        {period.sellOut.toLocaleString()} USD/Lt
                      </td>
                      <td className="py-3 text-center">
                        <span className="font-medium text-green-600">
                          +{period.margin.toLocaleString()}
                        </span>
                        {idx > 0 && marginDiff !== 0 && (
                          <span className={`ml-2 text-xs ${marginDiff > 0 ? "text-green-500" : "text-red-500"}`}>
                            ({marginDiff > 0 ? "+" : ""}{marginDiff})
                          </span>
                        )}
                      </td>
                      <td className="py-3 text-center font-medium text-slate-900 dark:text-white">
                        {period.marginPercent.toFixed(1)}%
                      </td>
                      <td className="py-3 text-right text-slate-600 dark:text-slate-400">
                        {period.volume.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
