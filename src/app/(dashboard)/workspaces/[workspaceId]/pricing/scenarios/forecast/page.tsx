"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  DollarSign,
  Percent,
  BarChart3,
  Target,
  AlertTriangle,
  ChevronRight,
  Download,
} from "lucide-react";
import dynamic from "next/dynamic";

import { scenarios, scenarioKPIs } from "@/features/pricing/data/scenarios-mock-data";

const AreaChart = dynamic(
  () => import("recharts").then((mod) => mod.AreaChart),
  { ssr: false }
);
const Area = dynamic(
  () => import("recharts").then((mod) => mod.Area),
  { ssr: false }
);
const BarChart = dynamic(
  () => import("recharts").then((mod) => mod.BarChart),
  { ssr: false }
);
const Bar = dynamic(
  () => import("recharts").then((mod) => mod.Bar),
  { ssr: false }
);
const XAxis = dynamic(
  () => import("recharts").then((mod) => mod.XAxis),
  { ssr: false }
);
const YAxis = dynamic(
  () => import("recharts").then((mod) => mod.YAxis),
  { ssr: false }
);
const CartesianGrid = dynamic(
  () => import("recharts").then((mod) => mod.CartesianGrid),
  { ssr: false }
);
const Tooltip = dynamic(
  () => import("recharts").then((mod) => mod.Tooltip),
  { ssr: false }
);
const Legend = dynamic(
  () => import("recharts").then((mod) => mod.Legend),
  { ssr: false }
);
const ResponsiveContainer = dynamic(
  () => import("recharts").then((mod) => mod.ResponsiveContainer),
  { ssr: false }
);

// Mock forecast data
const forecastData = [
  { month: "Jan", baseline: 45.2, optimistic: 47.5, pessimistic: 43.1, actual: 45.8 },
  { month: "Feb", baseline: 46.1, optimistic: 48.9, pessimistic: 43.8, actual: 46.2 },
  { month: "Mar", baseline: 47.8, optimistic: 51.2, pessimistic: 44.5, actual: 48.1 },
  { month: "Apr", baseline: 49.2, optimistic: 53.1, pessimistic: 45.6 },
  { month: "May", baseline: 50.5, optimistic: 54.8, pessimistic: 46.2 },
  { month: "Jun", baseline: 51.8, optimistic: 56.2, pessimistic: 47.1 },
  { month: "Jul", baseline: 53.1, optimistic: 57.9, pessimistic: 48.0 },
  { month: "Aug", baseline: 54.2, optimistic: 59.3, pessimistic: 48.8 },
  { month: "Sep", baseline: 55.1, optimistic: 60.5, pessimistic: 49.5 },
  { month: "Oct", baseline: 56.0, optimistic: 61.8, pessimistic: 50.2 },
  { month: "Nov", baseline: 56.8, optimistic: 62.9, pessimistic: 50.8 },
  { month: "Dec", baseline: 57.5, optimistic: 64.0, pessimistic: 51.3 },
];

const marginForecast = [
  { month: "Jan", baseline: 28.2, optimistic: 29.5, pessimistic: 26.8, actual: 28.5 },
  { month: "Feb", baseline: 28.5, optimistic: 30.1, pessimistic: 27.0, actual: 28.8 },
  { month: "Mar", baseline: 28.9, optimistic: 30.8, pessimistic: 27.2, actual: 29.1 },
  { month: "Apr", baseline: 29.2, optimistic: 31.2, pessimistic: 27.5 },
  { month: "May", baseline: 29.5, optimistic: 31.7, pessimistic: 27.8 },
  { month: "Jun", baseline: 29.8, optimistic: 32.1, pessimistic: 28.0 },
  { month: "Jul", baseline: 30.1, optimistic: 32.5, pessimistic: 28.2 },
  { month: "Aug", baseline: 30.3, optimistic: 32.9, pessimistic: 28.4 },
  { month: "Sep", baseline: 30.5, optimistic: 33.2, pessimistic: 28.6 },
  { month: "Oct", baseline: 30.7, optimistic: 33.5, pessimistic: 28.8 },
  { month: "Nov", baseline: 30.9, optimistic: 33.8, pessimistic: 29.0 },
  { month: "Dec", baseline: 31.0, optimistic: 34.0, pessimistic: 29.2 },
];

const categoryImpact = [
  { category: "Soft Drinks", revenue: 15.2, margin: 3.8, volume: 2.1 },
  { category: "Juices", revenue: 8.5, margin: 2.1, volume: 1.5 },
  { category: "Water", revenue: 5.2, margin: 1.2, volume: 3.2 },
  { category: "Energy Drinks", revenue: 12.8, margin: 4.5, volume: -0.8 },
  { category: "Alcoholic", revenue: 18.5, margin: 5.2, volume: 1.2 },
];

const sensitivityFactors = [
  { factor: "Price Elasticity", impact: 8.5, direction: "negative" },
  { factor: "Competitor Pricing", impact: 6.2, direction: "negative" },
  { factor: "Market Growth", impact: 5.8, direction: "positive" },
  { factor: "Cost Inflation", impact: 4.5, direction: "negative" },
  { factor: "Currency Exchange", impact: 3.2, direction: "negative" },
  { factor: "Promotion Effectiveness", impact: 2.8, direction: "positive" },
];

export default function ForecastPage() {
  const [selectedScenario, setSelectedScenario] = useState("all");
  const [timeHorizon, setTimeHorizon] = useState("12m");
  const [metricView, setMetricView] = useState("revenue");

  const activeScenarios = scenarios.filter((s) => s.status === "active" || s.status === "approved");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Forecasted Impact</h1>
          <p className="mt-1 text-slate-500">
            Project revenue, margin, and volume impact across scenarios
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Select value={selectedScenario} onValueChange={setSelectedScenario}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Scenario" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Scenarios</SelectItem>
                {activeScenarios.map((scenario) => (
                  <SelectItem key={scenario.id} value={scenario.id}>
                    {scenario.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={timeHorizon} onValueChange={setTimeHorizon}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Time Horizon" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3m">3 Months</SelectItem>
                <SelectItem value="6m">6 Months</SelectItem>
                <SelectItem value="12m">12 Months</SelectItem>
                <SelectItem value="24m">24 Months</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex-1" />
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Calendar className="h-4 w-4" />
              Last updated: Today
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">+12.5B</p>
                <p className="text-sm text-slate-500">Revenue Impact (USD)</p>
              </div>
            </div>
            <div className="mt-2 flex items-center text-xs text-green-600">
              <TrendingUp className="mr-1 h-3 w-3" />
              +8.2% vs baseline
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <Percent className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">+2.8%</p>
                <p className="text-sm text-slate-500">Margin Improvement</p>
              </div>
            </div>
            <div className="mt-2 flex items-center text-xs text-blue-600">
              <TrendingUp className="mr-1 h-3 w-3" />
              Projected EOY margin: 31%
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                <BarChart3 className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">+1.5%</p>
                <p className="text-sm text-slate-500">Volume Change</p>
              </div>
            </div>
            <div className="mt-2 flex items-center text-xs text-amber-600">
              <TrendingUp className="mr-1 h-3 w-3" />
              Net volume growth
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <Target className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-600">87%</p>
                <p className="text-sm text-slate-500">Confidence Level</p>
              </div>
            </div>
            <div className="mt-2 flex items-center text-xs text-slate-500">
              Based on historical accuracy
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Forecast Charts */}
      <Tabs value={metricView} onValueChange={setMetricView}>
        <TabsList>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="margin">Margin</TabsTrigger>
          <TabsTrigger value="comparison">Scenario Comparison</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Forecast by Scenario</CardTitle>
              <CardDescription>
                Monthly revenue projection in billions USD with confidence bands
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={forecastData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `${value}B`} />
                    <Tooltip
                      formatter={(value: number) => [`${value.toFixed(1)}B USD`, ""]}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="optimistic"
                      stackId="1"
                      stroke="#22c55e"
                      fill="#22c55e"
                      fillOpacity={0.2}
                      name="Optimistic"
                    />
                    <Area
                      type="monotone"
                      dataKey="baseline"
                      stackId="2"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.4}
                      name="Baseline"
                    />
                    <Area
                      type="monotone"
                      dataKey="pessimistic"
                      stackId="3"
                      stroke="#f59e0b"
                      fill="#f59e0b"
                      fillOpacity={0.2}
                      name="Pessimistic"
                    />
                    <Area
                      type="monotone"
                      dataKey="actual"
                      stroke="#8b5cf6"
                      fill="none"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Actual"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="margin" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Margin Forecast by Scenario</CardTitle>
              <CardDescription>
                Monthly gross margin projection with scenario ranges
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={marginForecast}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `${value}%`} />
                    <Tooltip
                      formatter={(value: number) => [`${value.toFixed(1)}%`, ""]}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="optimistic"
                      stroke="#22c55e"
                      fill="#22c55e"
                      fillOpacity={0.2}
                      name="Optimistic"
                    />
                    <Area
                      type="monotone"
                      dataKey="baseline"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.4}
                      name="Baseline"
                    />
                    <Area
                      type="monotone"
                      dataKey="pessimistic"
                      stroke="#f59e0b"
                      fill="#f59e0b"
                      fillOpacity={0.2}
                      name="Pessimistic"
                    />
                    <Area
                      type="monotone"
                      dataKey="actual"
                      stroke="#8b5cf6"
                      fill="none"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Actual"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Category Impact Comparison</CardTitle>
              <CardDescription>
                Projected impact by product category across key metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryImpact} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" tickFormatter={(value) => `${value}%`} />
                    <YAxis dataKey="category" type="category" width={100} />
                    <Tooltip
                      formatter={(value: number) => [`${value.toFixed(1)}%`, ""]}
                    />
                    <Legend />
                    <Bar dataKey="revenue" fill="#3b82f6" name="Revenue %" />
                    <Bar dataKey="margin" fill="#22c55e" name="Margin %" />
                    <Bar dataKey="volume" fill="#f59e0b" name="Volume %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Sensitivity Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Sensitivity Analysis</CardTitle>
            <CardDescription>Key factors impacting forecast accuracy</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sensitivityFactors.map((factor) => (
                <div key={factor.factor} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {factor.direction === "negative" ? (
                        <TrendingDown className="h-4 w-4 text-red-500" />
                      ) : (
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      )}
                      <span className="text-sm font-medium text-slate-900 dark:text-white">
                        {factor.factor}
                      </span>
                    </div>
                    <span
                      className={`text-sm font-semibold ${
                        factor.direction === "negative" ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      {factor.direction === "negative" ? "-" : "+"}
                      {factor.impact}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-2 rounded-full ${
                        factor.direction === "negative" ? "bg-red-500" : "bg-green-500"
                      }`}
                      style={{ width: `${factor.impact * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Risk Factors */}
        <Card>
          <CardHeader>
            <CardTitle>Key Assumptions & Risks</CardTitle>
            <CardDescription>Factors that may affect forecast accuracy</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white text-sm">
                    Competitor Response
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Major competitor may react with price reductions within 2-4 weeks
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                <Target className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white text-sm">
                    Demand Elasticity
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Assumes -1.2 elasticity based on historical data; actual may vary by segment
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white text-sm">
                    Market Growth
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Assumes 3% annual market growth; economic conditions may affect
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
                <DollarSign className="h-5 w-5 text-purple-600 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white text-sm">
                    Cost Assumptions
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Raw material costs assumed stable; commodity price fluctuations not included
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scenario Breakdown Table */}
      <Card>
        <CardHeader>
          <CardTitle>Scenario Summary</CardTitle>
          <CardDescription>Detailed metrics by scenario at forecast horizon</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b dark:border-slate-700">
                  <th className="text-left py-3 px-4 font-medium text-slate-500">Scenario</th>
                  <th className="text-right py-3 px-4 font-medium text-slate-500">Revenue (B USD)</th>
                  <th className="text-right py-3 px-4 font-medium text-slate-500">Margin %</th>
                  <th className="text-right py-3 px-4 font-medium text-slate-500">Volume Change</th>
                  <th className="text-right py-3 px-4 font-medium text-slate-500">Confidence</th>
                  <th className="text-center py-3 px-4 font-medium text-slate-500">Status</th>
                  <th className="py-3 px-4"></th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((scenario) => (
                  <tr key={scenario.id} className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900 dark:text-white">
                          {scenario.name}
                        </span>
                        <Badge variant="outline" className="text-xs">
                          {scenario.type}
                        </Badge>
                      </div>
                    </td>
                    <td className="text-right py-3 px-4 font-medium">
                      {(scenario.projectedMetrics.revenueImpact / 1000000000).toFixed(1)}
                    </td>
                    <td className="text-right py-3 px-4">
                      <span className={scenario.projectedMetrics.marginImpact >= 0 ? "text-green-600" : "text-red-600"}>
                        {scenario.projectedMetrics.marginImpact >= 0 ? "+" : ""}
                        {scenario.projectedMetrics.marginImpact.toFixed(1)}%
                      </span>
                    </td>
                    <td className="text-right py-3 px-4">
                      <span className={scenario.projectedMetrics.volumeImpact >= 0 ? "text-green-600" : "text-red-600"}>
                        {scenario.projectedMetrics.volumeImpact >= 0 ? "+" : ""}
                        {scenario.projectedMetrics.volumeImpact.toFixed(1)}%
                      </span>
                    </td>
                    <td className="text-right py-3 px-4">
                      <Badge
                        className={
                          scenario.projectedMetrics.confidence >= 80
                            ? "bg-green-100 text-green-700"
                            : scenario.projectedMetrics.confidence >= 60
                            ? "bg-amber-100 text-amber-700"
                            : "bg-red-100 text-red-700"
                        }
                      >
                        {scenario.projectedMetrics.confidence}%
                      </Badge>
                    </td>
                    <td className="text-center py-3 px-4">
                      <Badge
                        variant={scenario.status === "active" ? "default" : "outline"}
                        className={
                          scenario.status === "active"
                            ? "bg-green-100 text-green-700"
                            : scenario.status === "approved"
                            ? "bg-blue-100 text-blue-700"
                            : ""
                        }
                      >
                        {scenario.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm">
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
