"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RetailerBoxPlot } from "@/features/pricing/components/charts/retailer-boxplot";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";
import {
  Store,
  TrendingUp,
  Users,
  DollarSign,
  Download,
} from "lucide-react";

import { retailerDiscountStats } from "@/features/pricing/data/mock-data";

export default function DiscountByRetailerPage() {
  // Calculate summary metrics
  const avgMedian = retailerDiscountStats.reduce((sum, r) => sum + r.median, 0) / retailerDiscountStats.length;
  const totalTransactions = retailerDiscountStats.reduce((sum, r) => sum + r.transactionCount, 0);
  const maxRange = Math.max(...retailerDiscountStats.map((r) => r.max - r.min));

  // Market share data for pie chart
  const marketShareData = retailerDiscountStats.map((r, idx) => ({
    name: r.retailer,
    value: r.marketShare,
    fill: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#6B7280"][idx],
  }));

  // Discount comparison data for bar chart
  const discountComparisonData = retailerDiscountStats.map((r) => ({
    retailer: r.retailer,
    median: r.median,
    range: r.max - r.min,
    marketShare: r.marketShare,
  }));

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#6B7280"];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Discount by Retailer
          </h1>
          <p className="mt-1 text-slate-500">
            Compare discount distribution across major retailers
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Retailers Analyzed"
          value={retailerDiscountStats.length.toString()}
          icon={Store}
        />
        <KPICard
          title="Avg Median Discount"
          value={avgMedian.toFixed(1)}
          unit="%"
          icon={TrendingUp}
        />
        <KPICard
          title="Max Discount Range"
          value={maxRange.toFixed(1)}
          unit="%"
          change={maxRange > 8 ? 15 : -5}
          changeLabel={maxRange > 8 ? "high dispersion" : "good"}
          trend={maxRange > 8 ? "up" : "down"}
          trendPositive={maxRange <= 8}
          icon={DollarSign}
        />
        <KPICard
          title="Total Transactions"
          value={(totalTransactions / 1000).toFixed(1)}
          unit="K"
          icon={Users}
        />
      </div>

      {/* Main Box Plot */}
      <RetailerBoxPlot
        data={retailerDiscountStats}
        title="Discount Distribution by Retailer"
        description="Box plot showing min, Q1, median, Q3, and max discount rates"
        averageValue={avgMedian}
        insight="Different retailers show similar discount levels regardless of market share. Consider implementing tiered discount structure based on volume commitments."
      />

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Median vs Range Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>Median Discount & Range Comparison</CardTitle>
            <CardDescription>Discount consistency across retailers</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart
                data={discountComparisonData}
                margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="retailer"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                />
                <YAxis
                  tickFormatter={(value) => `${value}%`}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const retailer = retailerDiscountStats.find((r) => r.retailer === label);
                      return (
                        <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
                          <p className="font-semibold">{label}</p>
                          <div className="mt-2 space-y-1 text-sm">
                            <p>Median: {retailer?.median.toFixed(1)}%</p>
                            <p>Range: {(retailer?.max! - retailer?.min!).toFixed(1)}%</p>
                            <p>Market Share: {retailer?.marketShare.toFixed(1)}%</p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend />
                <Bar dataKey="median" name="Median Discount" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="range" name="Discount Range" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Market Share Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Market Share Distribution</CardTitle>
            <CardDescription>Volume share by retailer</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={marketShareData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={true}
                >
                  {marketShareData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => `${value.toFixed(1)}%`}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Retailer Detail Table */}
      <Card>
        <CardHeader>
          <CardTitle>Retailer Discount Summary</CardTitle>
          <CardDescription>Detailed statistics for each retailer</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-slate-700">
                  <th className="pb-3 text-left text-sm font-medium text-slate-500">Retailer</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Min</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Q1</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Median</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Q3</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Max</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Range</th>
                  <th className="pb-3 text-right text-sm font-medium text-slate-500">Market Share</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {retailerDiscountStats.map((retailer, idx) => {
                  const range = retailer.max - retailer.min;
                  const isHighRange = range > 8;

                  return (
                    <tr key={retailer.retailerId} className="border-b dark:border-slate-700 last:border-0">
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div
                            className="h-3 w-3 rounded"
                            style={{ backgroundColor: COLORS[idx] }}
                          />
                          <span className="font-medium text-slate-900 dark:text-white">
                            {retailer.retailer}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                        {retailer.min.toFixed(1)}%
                      </td>
                      <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                        {retailer.q1.toFixed(1)}%
                      </td>
                      <td className="py-3 text-center font-medium text-slate-900 dark:text-white">
                        {retailer.median.toFixed(1)}%
                      </td>
                      <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                        {retailer.q3.toFixed(1)}%
                      </td>
                      <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                        {retailer.max.toFixed(1)}%
                      </td>
                      <td className="py-3 text-center">
                        <span className={`font-medium ${isHighRange ? "text-amber-600" : "text-green-600"}`}>
                          {range.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-3 text-right font-medium text-slate-900 dark:text-white">
                        {retailer.marketShare.toFixed(1)}%
                      </td>
                      <td className="py-3 text-center">
                        <Badge variant={isHighRange ? "destructive" : "secondary"}>
                          {isHighRange ? "Review" : "OK"}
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
