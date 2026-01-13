"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RegionalPriceHeatmap } from "@/features/pricing/components/charts/regional-price-heatmap";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from "recharts";
import {
  MapPin,
  TrendingUp,
  Filter,
  Download,
  ArrowUpDown,
} from "lucide-react";

import { regionalPriceData } from "@/features/pricing/data/mock-data";

export default function RegionalComparisonPage() {
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [baseRegion, setBaseRegion] = useState<string>("Norte");

  const regions = [...new Set(regionalPriceData.map((d) => d.region))];
  const brands = [...new Set(regionalPriceData.map((d) => d.brand))];

  // Filter data based on selection
  const filteredData = selectedBrand === "all"
    ? regionalPriceData
    : regionalPriceData.filter((d) => d.brand === selectedBrand);

  // Recalculate price index based on selected base region
  const baseData = filteredData.filter((d) => d.region === baseRegion);
  const recalculatedData = filteredData.map((d) => {
    const baseBrandData = baseData.find((b) => b.brand === d.brand);
    const basePrice = baseBrandData?.avgPrice || d.avgPrice;
    const newIndex = (d.avgPrice / basePrice) * 100;
    return {
      ...d,
      priceIndex: Math.round(newIndex),
      variance: Math.round(newIndex - 100),
    };
  });

  // Prepare data for bar chart (by region)
  const regionComparisonData = regions.map((region) => {
    const regionData = recalculatedData.filter((d) => d.region === region);
    const avgIndex = regionData.reduce((sum, d) => sum + d.priceIndex, 0) / regionData.length;
    const totalVolume = regionData.reduce((sum, d) => sum + d.volume, 0);

    return {
      region,
      avgIndex: Math.round(avgIndex * 10) / 10,
      volume: totalVolume,
      isBase: region === baseRegion,
    };
  });

  // Calculate metrics
  const maxIndex = Math.max(...regionComparisonData.map((d) => d.avgIndex));
  const minIndex = Math.min(...regionComparisonData.map((d) => d.avgIndex));
  const indexRange = maxIndex - minIndex;

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Region Comparison
          </h1>
          <p className="mt-1 text-slate-500">
            Side-by-side comparison of pricing across all regions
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
          <Select value={selectedBrand} onValueChange={setSelectedBrand}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Brand" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Brands</SelectItem>
              {brands.map((brand) => (
                <SelectItem key={brand} value={brand}>{brand}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-4 w-4 text-slate-500" />
            <span className="text-sm text-slate-600 dark:text-slate-400">Base Region:</span>
          </div>
          <Select value={baseRegion} onValueChange={setBaseRegion}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Base Region" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region) => (
                <SelectItem key={region} value={region}>{region}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Comparison KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Highest Index"
          value={maxIndex.toFixed(1)}
          change={maxIndex - 100}
          changeLabel="vs base"
          trend="up"
          trendPositive={false}
          icon={TrendingUp}
        />
        <KPICard
          title="Lowest Index"
          value={minIndex.toFixed(1)}
          change={minIndex - 100}
          changeLabel="vs base"
          trend="down"
          icon={TrendingUp}
        />
        <KPICard
          title="Index Range"
          value={indexRange.toFixed(1)}
          change={indexRange > 6 ? 15 : -5}
          changeLabel={indexRange > 6 ? "high variance" : "aligned"}
          trend={indexRange > 6 ? "up" : "down"}
          trendPositive={indexRange <= 6}
          icon={MapPin}
        />
        <KPICard
          title="Base Region"
          value={baseRegion}
          icon={MapPin}
        />
      </div>

      {/* Region Bar Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Regional Price Index Comparison</CardTitle>
          <CardDescription>
            Average price index by region (base: {baseRegion} = 100)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={regionComparisonData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis
                dataKey="region"
                tick={{ fill: '#64748b', fontSize: 11 }}
              />
              <YAxis
                domain={[95, 110]}
                tick={{ fill: '#64748b', fontSize: 11 }}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const data = regionComparisonData.find((d) => d.region === label);
                    return (
                      <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
                        <p className="font-semibold">{label} {data?.isBase && "(Base)"}</p>
                        <div className="mt-2 space-y-1 text-sm">
                          <p>Price Index: {data?.avgIndex}</p>
                          <p>vs Base: {((data?.avgIndex || 100) - 100).toFixed(1)}%</p>
                          <p>Volume: {data?.volume.toFixed(1)} MM Lt</p>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <ReferenceLine
                y={100}
                stroke="#EF4444"
                strokeDasharray="5 5"
                label={{
                  value: "Base = 100",
                  position: "right",
                  fill: "#EF4444",
                  fontSize: 11,
                }}
              />
              <Bar dataKey="avgIndex" name="Price Index" radius={[4, 4, 0, 0]}>
                {regionComparisonData.map((entry, index) => (
                  <rect
                    key={`cell-${index}`}
                    fill={entry.isBase ? "#10B981" : entry.avgIndex > 102 ? "#EF4444" : entry.avgIndex < 98 ? "#3B82F6" : "#F59E0B"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t pt-4 dark:border-slate-700">
            <span className="text-sm text-slate-500">Price Level:</span>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded bg-green-500" />
              <span className="text-xs text-slate-600 dark:text-slate-400">Base Region</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded bg-red-500" />
              <span className="text-xs text-slate-600 dark:text-slate-400">Premium (&gt;102)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded bg-amber-500" />
              <span className="text-xs text-slate-600 dark:text-slate-400">Neutral (98-102)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded bg-blue-500" />
              <span className="text-xs text-slate-600 dark:text-slate-400">Discount (&lt;98)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Heatmap */}
      <RegionalPriceHeatmap
        data={recalculatedData}
        title="Detailed Price Index Matrix"
        description={`Price index relative to ${baseRegion} = 100`}
        baseRegion={baseRegion}
        insight={indexRange > 6
          ? `Price variance of ${indexRange.toFixed(1)} points detected across regions. Standardizing pricing could improve margins by 2.1 Bn USD.`
          : "Regional pricing is well-aligned. Continue monitoring for drift."
        }
      />

      {/* Region Detail Table */}
      <Card>
        <CardHeader>
          <CardTitle>Region Pricing Detail</CardTitle>
          <CardDescription>Complete pricing data for all region-brand combinations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-slate-700">
                  <th className="pb-3 text-left text-sm font-medium text-slate-500">Region</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-500">Brand</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Avg Price</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Price Index</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">vs Base</th>
                  <th className="pb-3 text-right text-sm font-medium text-slate-500">Volume (MM Lt)</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {recalculatedData
                  .sort((a, b) => a.region.localeCompare(b.region) || a.brand.localeCompare(b.brand))
                  .map((item) => {
                    const isBase = item.region === baseRegion;
                    const isPremium = item.priceIndex > 102;
                    const isDiscount = item.priceIndex < 98;

                    return (
                      <tr key={`${item.region}-${item.brand}`} className="border-b dark:border-slate-700 last:border-0">
                        <td className="py-3 font-medium text-slate-900 dark:text-white">
                          {item.region}
                          {isBase && (
                            <Badge variant="outline" className="ml-2 text-xs">Base</Badge>
                          )}
                        </td>
                        <td className="py-3 text-slate-600 dark:text-slate-400">
                          {item.brand}
                        </td>
                        <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                          {item.avgPrice.toLocaleString()} USD
                        </td>
                        <td className="py-3 text-center font-medium text-slate-900 dark:text-white">
                          {item.priceIndex}
                        </td>
                        <td className="py-3 text-center">
                          <span className={`font-medium ${
                            item.variance > 2 ? "text-red-600" :
                            item.variance < -2 ? "text-blue-600" :
                            "text-green-600"
                          }`}>
                            {item.variance > 0 ? "+" : ""}{item.variance}%
                          </span>
                        </td>
                        <td className="py-3 text-right text-slate-600 dark:text-slate-400">
                          {item.volume.toFixed(1)}
                        </td>
                        <td className="py-3 text-center">
                          <Badge variant={
                            isBase ? "default" :
                            isPremium ? "destructive" :
                            isDiscount ? "secondary" :
                            "outline"
                          }>
                            {isBase ? "Base" :
                             isPremium ? "Premium" :
                             isDiscount ? "Discount" :
                             "Aligned"}
                          </Badge>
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
