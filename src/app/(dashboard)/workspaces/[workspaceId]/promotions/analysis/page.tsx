"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import {
  ScatterChart,
  Scatter,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  Legend,
  ReferenceLine,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Target,
  DollarSign,
  BarChart3,
  Lightbulb,
  Download,
  Filter,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

import {
  promoEffectivenessData,
  strategicAnalysisData,
  promoSummaryStats,
} from "@/features/promotions/data/mock-data";

// ROI vs Spend Efficiency data
const roiEfficiencyData = promoEffectivenessData.map((p) => ({
  name: p.promoName.substring(0, 20),
  roi: p.roi,
  spend: p.promoSpend / 1000,
  lift: p.liftPercent,
  category: p.category,
  retailer: p.retailer,
}));

// Under/Over Investment analysis
const investmentAnalysisData = [
  { area: "E-commerce", current: 8, optimal: 15, gap: 7, type: "under" },
  { area: "Club Channel", current: 12, optimal: 18, gap: 6, type: "under" },
  { area: "Hispanic Markets", current: 5, optimal: 10, gap: 5, type: "under" },
  { area: "Traditional Grocery", current: 35, optimal: 28, gap: -7, type: "over" },
  { area: "Deep Discounts", current: 25, optimal: 18, gap: -7, type: "over" },
  { area: "Feature Ads", current: 15, optimal: 11, gap: -4, type: "over" },
];

// Category effectiveness comparison
const categoryEffectivenessData = [
  { category: "Beverages", roi: 2.8, lift: 45, cannibalization: 12, efficiency: 0.36 },
  { category: "Snacks", roi: 1.9, lift: 30, cannibalization: 18, efficiency: 0.52 },
  { category: "Cereal", roi: 3.3, lift: 40, cannibalization: 8, efficiency: 0.31 },
  { category: "Dairy", roi: 1.4, lift: 30, cannibalization: 22, efficiency: 0.69 },
  { category: "Personal Care", roi: 4.2, lift: 40, cannibalization: 6, efficiency: 0.24 },
];

// Promo type performance
const promoTypePerformance = [
  { type: "BOGO", avgROI: 2.8, avgLift: 50, frequency: 24, trend: "up" },
  { type: "TPR", avgROI: 1.9, avgLift: 30, frequency: 35, trend: "stable" },
  { type: "Display", avgROI: 3.3, avgLift: 40, frequency: 18, trend: "up" },
  { type: "Feature", avgROI: 4.2, avgLift: 40, frequency: 12, trend: "up" },
  { type: "Markdown", avgROI: 1.4, avgLift: 30, frequency: 8, trend: "down" },
];

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function StrategicAnalysisPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const { effectiveness } = promoSummaryStats;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Strategic Analysis
          </h1>
          <p className="mt-1 text-slate-500">
            Analyze macro effectiveness and identify investment opportunities
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="beverages">Beverages</SelectItem>
              <SelectItem value="snacks">Snacks</SelectItem>
              <SelectItem value="cereal">Cereal</SelectItem>
              <SelectItem value="dairy">Dairy</SelectItem>
              <SelectItem value="personal-care">Personal Care</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Analysis
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Average ROI"
          value={effectiveness.avgROI.toString()}
          unit="x"
          change={12}
          changeLabel="vs target"
          trend="up"
          trendPositive={true}
          icon={TrendingUp}
        />
        <KPICard
          title="Avg Sales Lift"
          value={effectiveness.avgLift.toString()}
          unit="%"
          change={5}
          changeLabel="vs benchmark"
          trend="up"
          trendPositive={true}
          icon={BarChart3}
        />
        <KPICard
          title="Cannibalization Rate"
          value={effectiveness.avgCannibalization.toString()}
          unit="%"
          change={-2}
          changeLabel="vs last period"
          trend="down"
          trendPositive={true}
          icon={AlertTriangle}
        />
        <KPICard
          title="Underinvested Areas"
          value="3"
          change={15}
          changeLabel="potential uplift"
          trend="up"
          trendPositive={true}
          icon={Target}
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="effectiveness" className="space-y-4">
        <TabsList>
          <TabsTrigger value="effectiveness">Macro Effectiveness</TabsTrigger>
          <TabsTrigger value="investment">Investment Analysis</TabsTrigger>
          <TabsTrigger value="opportunities">Opportunity Areas</TabsTrigger>
        </TabsList>

        {/* Macro Effectiveness Tab */}
        <TabsContent value="effectiveness" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* ROI vs Spend Scatter Plot */}
            <Card>
              <CardHeader>
                <CardTitle>ROI vs Promotional Spend</CardTitle>
                <CardDescription>
                  Identify high-efficiency promotions (upper-left quadrant)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      type="number"
                      dataKey="spend"
                      name="Spend"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      tickFormatter={(v) => `$${v}K`}
                      label={{ value: "Spend ($K)", position: "bottom", offset: 0 }}
                    />
                    <YAxis
                      type="number"
                      dataKey="roi"
                      name="ROI"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      tickFormatter={(v) => `${v}x`}
                      label={{ value: "ROI", angle: -90, position: "insideLeft" }}
                    />
                    <ReferenceLine y={2.0} stroke="#F59E0B" strokeDasharray="5 5" />
                    <ReferenceLine x={40} stroke="#F59E0B" strokeDasharray="5 5" />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                              <p className="font-semibold">{data.name}</p>
                              <div className="mt-2 space-y-1 text-sm">
                                <p>ROI: {data.roi}x</p>
                                <p>Spend: ${data.spend}K</p>
                                <p>Lift: {data.lift}%</p>
                                <p className="text-slate-500">{data.retailer}</p>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Scatter
                      name="Promotions"
                      data={roiEfficiencyData}
                      fill="#3B82F6"
                    >
                      {roiEfficiencyData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.roi >= 2.5 ? "#10B981" : entry.roi >= 1.8 ? "#F59E0B" : "#EF4444"}
                        />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
                <div className="mt-4 flex items-center justify-center gap-6 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                    <span>High ROI (≥2.5x)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="h-3 w-3 rounded-full bg-amber-500" />
                    <span>Medium ROI (1.8-2.5x)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <span>Low ROI (&lt;1.8x)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Category Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Category Performance Comparison</CardTitle>
                <CardDescription>ROI and efficiency metrics by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart
                    data={categoryEffectivenessData}
                    layout="vertical"
                    margin={{ left: 80 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      type="number"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      domain={[0, 5]}
                      tickFormatter={(v) => `${v}x`}
                    />
                    <YAxis
                      type="category"
                      dataKey="category"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                    />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = categoryEffectivenessData.find(
                            (d) => d.category === label
                          );
                          return (
                            <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                              <p className="font-semibold">{label}</p>
                              <div className="mt-2 space-y-1 text-sm">
                                <p>ROI: {data?.roi}x</p>
                                <p>Avg Lift: {data?.lift}%</p>
                                <p>Cannibalization: {data?.cannibalization}%</p>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="roi" name="ROI" radius={[0, 4, 4, 0]}>
                      {categoryEffectivenessData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Promo Type Performance Table */}
          <Card>
            <CardHeader>
              <CardTitle>Promotion Type Performance</CardTitle>
              <CardDescription>
                Effectiveness metrics by promotion mechanic
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b dark:border-slate-700">
                      <th className="pb-3 text-left text-sm font-medium text-slate-500">
                        Promo Type
                      </th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">
                        Avg ROI
                      </th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">
                        Avg Lift
                      </th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">
                        Frequency
                      </th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">
                        Trend
                      </th>
                      <th className="pb-3 text-right text-sm font-medium text-slate-500">
                        Recommendation
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {promoTypePerformance.map((type, idx) => (
                      <tr
                        key={type.type}
                        className="border-b dark:border-slate-700 last:border-0"
                      >
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <div
                              className="h-3 w-3 rounded"
                              style={{ backgroundColor: COLORS[idx] }}
                            />
                            <span className="font-medium text-slate-900 dark:text-white">
                              {type.type}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 text-center">
                          <span
                            className={`font-medium ${
                              type.avgROI >= 3
                                ? "text-green-600"
                                : type.avgROI >= 2
                                ? "text-slate-900 dark:text-white"
                                : "text-amber-600"
                            }`}
                          >
                            {type.avgROI}x
                          </span>
                        </td>
                        <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                          {type.avgLift}%
                        </td>
                        <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                          {type.frequency} promos/yr
                        </td>
                        <td className="py-3 text-center">
                          {type.trend === "up" ? (
                            <Badge className="bg-green-100 text-green-700">
                              <ArrowUpRight className="mr-1 h-3 w-3" />
                              Improving
                            </Badge>
                          ) : type.trend === "down" ? (
                            <Badge className="bg-red-100 text-red-700">
                              <ArrowDownRight className="mr-1 h-3 w-3" />
                              Declining
                            </Badge>
                          ) : (
                            <Badge variant="secondary">Stable</Badge>
                          )}
                        </td>
                        <td className="py-3 text-right text-sm text-slate-500">
                          {type.avgROI >= 3
                            ? "Increase investment"
                            : type.avgROI >= 2
                            ? "Maintain current level"
                            : "Review and optimize"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Investment Analysis Tab */}
        <TabsContent value="investment" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Under/Over Investment Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Investment Gap Analysis</CardTitle>
                <CardDescription>
                  Current vs optimal spend allocation by area
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart
                    data={investmentAnalysisData}
                    layout="vertical"
                    margin={{ left: 100 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      type="number"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <YAxis
                      type="category"
                      dataKey="area"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                    />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = investmentAnalysisData.find((d) => d.area === label);
                          return (
                            <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                              <p className="font-semibold">{label}</p>
                              <div className="mt-2 space-y-1 text-sm">
                                <p>Current: {data?.current}%</p>
                                <p>Optimal: {data?.optimal}%</p>
                                <p
                                  className={
                                    data?.type === "under" ? "text-green-600" : "text-red-600"
                                  }
                                >
                                  Gap: {data?.gap! > 0 ? "+" : ""}
                                  {data?.gap}%
                                </p>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Legend />
                    <Bar dataKey="current" name="Current" fill="#94A3B8" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="optimal" name="Optimal" fill="#3B82F6" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Investment Summary Cards */}
            <div className="space-y-4">
              <Card className="border-green-200 bg-green-50/50 dark:border-green-900 dark:bg-green-900/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
                    <ArrowUpRight className="h-5 w-5" />
                    Underinvested Areas
                  </CardTitle>
                  <CardDescription>Areas with high ROI potential</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {investmentAnalysisData
                      .filter((d) => d.type === "under")
                      .map((area) => (
                        <div
                          key={area.area}
                          className="flex items-center justify-between rounded-lg bg-white p-3 dark:bg-slate-800"
                        >
                          <div>
                            <p className="font-medium text-slate-900 dark:text-white">
                              {area.area}
                            </p>
                            <p className="text-sm text-slate-500">
                              Current: {area.current}% → Optimal: {area.optimal}%
                            </p>
                          </div>
                          <Badge className="bg-green-100 text-green-700">
                            +{area.gap}% opportunity
                          </Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-red-200 bg-red-50/50 dark:border-red-900 dark:bg-red-900/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-700 dark:text-red-400">
                    <ArrowDownRight className="h-5 w-5" />
                    Overinvested Areas
                  </CardTitle>
                  <CardDescription>Areas with diminishing returns</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {investmentAnalysisData
                      .filter((d) => d.type === "over")
                      .map((area) => (
                        <div
                          key={area.area}
                          className="flex items-center justify-between rounded-lg bg-white p-3 dark:bg-slate-800"
                        >
                          <div>
                            <p className="font-medium text-slate-900 dark:text-white">
                              {area.area}
                            </p>
                            <p className="text-sm text-slate-500">
                              Current: {area.current}% → Optimal: {area.optimal}%
                            </p>
                          </div>
                          <Badge className="bg-red-100 text-red-700">
                            {area.gap}% excess
                          </Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Opportunity Areas Tab */}
        <TabsContent value="opportunities" className="space-y-6">
          <div className="grid gap-6">
            {strategicAnalysisData.map((analysis) => (
              <Card key={analysis.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{analysis.category}</CardTitle>
                      <CardDescription>{analysis.brand}</CardDescription>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">
                          {analysis.avgROI}x
                        </p>
                        <p className="text-sm text-slate-500">Avg ROI</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">
                          ${(analysis.totalIncrementalRevenue / 1000000).toFixed(1)}M
                        </p>
                        <p className="text-sm text-slate-500">Incremental Revenue</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 lg:grid-cols-3">
                    {/* Summary Stats */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-slate-500">Key Metrics</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                          <p className="text-lg font-semibold">
                            ${(analysis.totalPromoSpend / 1000000).toFixed(1)}M
                          </p>
                          <p className="text-xs text-slate-500">Total Spend</p>
                        </div>
                        <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                          <p className="text-lg font-semibold">{analysis.promoFrequency}</p>
                          <p className="text-xs text-slate-500">Promos/Year</p>
                        </div>
                        <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                          <p className="text-lg font-semibold">{analysis.avgDiscountDepth}%</p>
                          <p className="text-xs text-slate-500">Avg Discount</p>
                        </div>
                        <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                          <p className="text-lg font-semibold text-green-600">
                            {analysis.avgROI}x
                          </p>
                          <p className="text-xs text-slate-500">Avg ROI</p>
                        </div>
                      </div>
                    </div>

                    {/* Investment Opportunities */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-slate-500">
                        Underinvestment Areas
                      </h4>
                      <div className="space-y-2">
                        {analysis.underInvestmentAreas.map((area, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-2 dark:border-green-900 dark:bg-green-900/20"
                          >
                            <ArrowUpRight className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-green-700 dark:text-green-300">
                              {area}
                            </span>
                          </div>
                        ))}
                        {analysis.overInvestmentAreas.map((area, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-2 dark:border-red-900 dark:bg-red-900/20"
                          >
                            <ArrowDownRight className="h-4 w-4 text-red-600" />
                            <span className="text-sm text-red-700 dark:text-red-300">
                              {area}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-slate-500">Recommendations</h4>
                      <div className="space-y-2">
                        {analysis.recommendations.map((rec, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 rounded-lg bg-blue-50 p-2 dark:bg-blue-900/20"
                          >
                            <Lightbulb className="h-4 w-4 text-blue-600 mt-0.5" />
                            <span className="text-sm text-blue-700 dark:text-blue-300">
                              {rec}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
