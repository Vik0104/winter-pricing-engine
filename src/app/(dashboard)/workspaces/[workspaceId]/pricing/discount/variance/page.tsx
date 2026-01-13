"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DiscountScatterPlot } from "@/features/pricing/components/charts/discount-scatter-plot";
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
} from "recharts";
import {
  Percent,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Download,
  Filter,
} from "lucide-react";

import { discountScatterData } from "@/features/pricing/data/mock-data";

export default function DiscountVariancePage() {
  const [selectedSegment, setSelectedSegment] = useState<string>("all");
  const [selectedChannel, setSelectedChannel] = useState<string>("all");

  // Filter data based on selections
  const filteredData = discountScatterData.filter((d) => {
    if (selectedSegment !== "all" && d.segment !== selectedSegment) return false;
    if (selectedChannel !== "all" && d.channel !== selectedChannel) return false;
    return true;
  });

  // Calculate variance metrics
  const avgDiscount = filteredData.reduce((sum, d) => sum + d.discount, 0) / filteredData.length;
  const variance = filteredData.reduce((sum, d) => sum + Math.pow(d.discount - avgDiscount, 2), 0) / filteredData.length;
  const stdDev = Math.sqrt(variance);
  const cv = (stdDev / avgDiscount) * 100; // Coefficient of variation

  // High variance clients (more than 1.5 std dev from mean)
  const highVarianceClients = filteredData.filter(
    (d) => Math.abs(d.discount - avgDiscount) > stdDev * 1.5
  );

  // Segment variance data for bar chart
  const segments = [...new Set(discountScatterData.map((d) => d.segment))];
  const segmentVarianceData = segments.map((segment) => {
    const segmentData = discountScatterData.filter((d) => d.segment === segment);
    const segAvg = segmentData.reduce((sum, d) => sum + d.discount, 0) / segmentData.length;
    const segMax = Math.max(...segmentData.map((d) => d.discount));
    const segMin = Math.min(...segmentData.map((d) => d.discount));
    return {
      segment,
      avg: segAvg,
      min: segMin,
      max: segMax,
      range: segMax - segMin,
    };
  });

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Discount Variance Analysis
          </h1>
          <p className="mt-1 text-slate-500">
            Identify discount dispersion patterns and outliers
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-4 py-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Filters:</span>
          </div>
          <Select value={selectedSegment} onValueChange={setSelectedSegment}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Segment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Segments</SelectItem>
              <SelectItem value="Segment 1">Segment 1</SelectItem>
              <SelectItem value="Segment 2">Segment 2</SelectItem>
              <SelectItem value="Segment 3">Segment 3</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedChannel} onValueChange={setSelectedChannel}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Channel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Channels</SelectItem>
              <SelectItem value="Modern Trade">Modern Trade</SelectItem>
              <SelectItem value="Traditional">Traditional</SelectItem>
              <SelectItem value="Wholesale">Wholesale</SelectItem>
              <SelectItem value="E-commerce">E-commerce</SelectItem>
            </SelectContent>
          </Select>
          {(selectedSegment !== "all" || selectedChannel !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedSegment("all");
                setSelectedChannel("all");
              }}
            >
              Clear filters
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Variance KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Average Discount"
          value={avgDiscount.toFixed(1)}
          unit="%"
          icon={Percent}
        />
        <KPICard
          title="Standard Deviation"
          value={stdDev.toFixed(2)}
          unit="%"
          change={cv > 30 ? 15 : -5}
          changeLabel={cv > 30 ? "high variance" : "acceptable"}
          trend={cv > 30 ? "up" : "down"}
          trendPositive={cv <= 30}
          icon={TrendingUp}
        />
        <KPICard
          title="Coefficient of Variation"
          value={cv.toFixed(1)}
          unit="%"
          icon={TrendingDown}
        />
        <KPICard
          title="Outlier Clients"
          value={highVarianceClients.length.toString()}
          change={highVarianceClients.length}
          changeLabel="need review"
          trend={highVarianceClients.length > 0 ? "up" : "stable"}
          trendPositive={highVarianceClients.length === 0}
          icon={AlertTriangle}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Main Scatter Plot */}
        <DiscountScatterPlot
          data={filteredData}
          averageDiscount={avgDiscount}
          title="Client Discount Distribution"
          description={`${filteredData.length} clients analyzed`}
          insight={cv > 30
            ? `High variance detected (CV: ${cv.toFixed(1)}%). ${highVarianceClients.length} clients are outliers requiring review.`
            : `Discount variance is within acceptable range (CV: ${cv.toFixed(1)}%).`
          }
        />

        {/* Segment Variance Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Discount Range by Segment</CardTitle>
            <CardDescription>Min-Max spread within each segment</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart
                data={segmentVarianceData}
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="segment"
                  tick={{ fill: '#64748b', fontSize: 11 }}
                />
                <YAxis
                  tickFormatter={(value) => `${value}%`}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const data = segmentVarianceData.find((d) => d.segment === label);
                      return (
                        <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
                          <p className="font-semibold">{label}</p>
                          <div className="mt-2 space-y-1 text-sm">
                            <p>Max: {data?.max.toFixed(1)}%</p>
                            <p>Avg: {data?.avg.toFixed(1)}%</p>
                            <p>Min: {data?.min.toFixed(1)}%</p>
                            <p className="font-medium pt-1 border-t mt-2">
                              Range: {data?.range.toFixed(1)}%
                            </p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="range" radius={[4, 4, 0, 0]}>
                  {segmentVarianceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Outlier Clients Table */}
      {highVarianceClients.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Outlier Clients
            </CardTitle>
            <CardDescription>
              Clients with discount rates significantly different from segment average
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b dark:border-slate-700">
                    <th className="pb-3 text-left text-sm font-medium text-slate-500">Client</th>
                    <th className="pb-3 text-center text-sm font-medium text-slate-500">Segment</th>
                    <th className="pb-3 text-center text-sm font-medium text-slate-500">Channel</th>
                    <th className="pb-3 text-center text-sm font-medium text-slate-500">Discount</th>
                    <th className="pb-3 text-center text-sm font-medium text-slate-500">Deviation</th>
                    <th className="pb-3 text-right text-sm font-medium text-slate-500">Sales (USD M)</th>
                  </tr>
                </thead>
                <tbody>
                  {highVarianceClients.map((client) => {
                    const deviation = client.discount - avgDiscount;
                    const isAbove = deviation > 0;

                    return (
                      <tr key={client.clientId} className="border-b dark:border-slate-700 last:border-0">
                        <td className="py-3 font-medium text-slate-900 dark:text-white">
                          {client.clientName}
                        </td>
                        <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                          {client.segment}
                        </td>
                        <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                          {client.channel}
                        </td>
                        <td className="py-3 text-center font-medium text-slate-900 dark:text-white">
                          {client.discount.toFixed(1)}%
                        </td>
                        <td className="py-3 text-center">
                          <Badge variant={isAbove ? "destructive" : "secondary"}>
                            {isAbove ? "+" : ""}{deviation.toFixed(1)}%
                          </Badge>
                        </td>
                        <td className="py-3 text-right text-slate-600 dark:text-slate-400">
                          {(client.sales / 1000000).toFixed(1)}M
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
