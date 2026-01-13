"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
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
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  Treemap,
} from "recharts";
import {
  Wallet,
  TrendingUp,
  DollarSign,
  GitBranch,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Settings,
  Target,
  PieChart as PieChartIcon,
  BarChart3,
  Lightbulb,
} from "lucide-react";

import {
  budgetAllocationData,
  promoSummaryStats,
} from "@/features/promotions/data/mock-data";

// Budget by retailer
const budgetByRetailer = [
  { name: "Walmart", budget: 520, share: 28, roi: 2.8, color: "#3B82F6" },
  { name: "Kroger", budget: 350, share: 19, roi: 1.6, color: "#10B981" },
  { name: "Target", budget: 320, share: 17, roi: 2.4, color: "#F59E0B" },
  { name: "Costco", budget: 380, share: 20, roi: 1.8, color: "#EF4444" },
  { name: "Others", budget: 300, share: 16, roi: 2.2, color: "#8B5CF6" },
];

// Budget by category
const budgetByCategory = [
  { name: "Beverages", value: 35, budget: 5.25, roi: 2.5 },
  { name: "Snacks", value: 25, budget: 3.75, roi: 1.9 },
  { name: "Cereal", value: 18, budget: 2.7, roi: 3.3 },
  { name: "Dairy", value: 12, budget: 1.8, roi: 1.4 },
  { name: "Personal Care", value: 10, budget: 1.5, roi: 4.2 },
];

// Monthly budget trend
const monthlyBudgetTrend = [
  { month: "Jan", planned: 1.2, actual: 1.15, roi: 2.3 },
  { month: "Feb", planned: 1.4, actual: 1.52, roi: 2.1 },
  { month: "Mar", planned: 1.3, actual: 1.28, roi: 2.4 },
  { month: "Apr", planned: 1.1, actual: 1.08, roi: 2.6 },
  { month: "May", planned: 1.5, actual: 1.48, roi: 2.2 },
  { month: "Jun", planned: 1.6, actual: 1.55, roi: 2.5 },
];

// Treemap data for hierarchical budget view
const treemapData = [
  {
    name: "Beverages",
    children: [
      { name: "Walmart", size: 180, roi: 2.8 },
      { name: "Kroger", size: 120, roi: 2.2 },
      { name: "Target", size: 90, roi: 2.6 },
    ],
  },
  {
    name: "Snacks",
    children: [
      { name: "Walmart", size: 130, roi: 2.1 },
      { name: "Costco", size: 100, roi: 1.8 },
      { name: "Target", size: 80, roi: 2.4 },
    ],
  },
  {
    name: "Cereal",
    children: [
      { name: "Walmart", size: 110, roi: 3.2 },
      { name: "Kroger", size: 85, roi: 3.1 },
    ],
  },
];

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function BudgetAllocationPage() {
  const [viewMode, setViewMode] = useState<string>("retailer");
  const { budget } = promoSummaryStats;

  const totalRecommendedChange = budgetAllocationData.reduce(
    (sum, b) => sum + (b.recommendedBudget - b.currentBudget),
    0
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Budget Allocation
          </h1>
          <p className="mt-1 text-slate-500">
            Define macro guidelines for promotional budget allocation
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={viewMode} onValueChange={setViewMode}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="View by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="retailer">By Retailer</SelectItem>
              <SelectItem value="category">By Category</SelectItem>
              <SelectItem value="brand">By Brand</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button size="sm">
            <Settings className="mr-2 h-4 w-4" />
            Configure Rules
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Budget"
          value={(budget.totalBudget / 1000000).toFixed(1)}
          unit="M"
          icon={Wallet}
        />
        <KPICard
          title="Allocated"
          value={(budget.allocated / 1000000).toFixed(1)}
          unit="M"
          change={budget.utilizationRate}
          changeLabel="utilization"
          trend="up"
          trendPositive={true}
          icon={DollarSign}
        />
        <KPICard
          title="Remaining"
          value={(budget.remaining / 1000000).toFixed(1)}
          unit="M"
          icon={Target}
        />
        <KPICard
          title="Reallocation Recommended"
          value={(Math.abs(totalRecommendedChange) / 1000).toFixed(0)}
          unit="K"
          change={8}
          changeLabel="potential uplift"
          trend="up"
          trendPositive={true}
          icon={TrendingUp}
        />
      </div>

      {/* Budget Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Budget Utilization</CardTitle>
          <CardDescription>
            Year-to-date promotional spend against total budget
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">
                ${(budget.allocated / 1000000).toFixed(1)}M allocated of $
                {(budget.totalBudget / 1000000).toFixed(1)}M total
              </span>
              <span className="font-medium">{budget.utilizationRate}%</span>
            </div>
            <Progress value={budget.utilizationRate} className="h-3" />
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Q1: 35%</span>
              <span>Q2: 28%</span>
              <span>Q3: 20%</span>
              <span>Q4: 17% (remaining)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Budget Overview</TabsTrigger>
          <TabsTrigger value="allocation">Allocation Recommendations</TabsTrigger>
          <TabsTrigger value="strategy">Strategy Guidelines</TabsTrigger>
        </TabsList>

        {/* Budget Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Budget by Retailer */}
            <Card>
              <CardHeader>
                <CardTitle>Budget Distribution by Retailer</CardTitle>
                <CardDescription>Promotional spend allocation</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={budgetByRetailer} layout="vertical" margin={{ left: 80 }}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      type="number"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      tickFormatter={(v) => `$${v}K`}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                    />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = budgetByRetailer.find((d) => d.name === label);
                          return (
                            <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                              <p className="font-semibold">{label}</p>
                              <div className="mt-2 space-y-1 text-sm">
                                <p>Budget: ${data?.budget}K</p>
                                <p>Share: {data?.share}%</p>
                                <p>Expected ROI: {data?.roi}x</p>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="budget" radius={[0, 4, 4, 0]}>
                      {budgetByRetailer.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Budget by Category Pie */}
            <Card>
              <CardHeader>
                <CardTitle>Budget Share by Category</CardTitle>
                <CardDescription>Percentage allocation across categories</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={budgetByCategory}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={true}
                    >
                      {budgetByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                              <p className="font-semibold">{data.name}</p>
                              <div className="mt-2 space-y-1 text-sm">
                                <p>Budget: ${data.budget}M</p>
                                <p>Share: {data.value}%</p>
                                <p>Avg ROI: {data.roi}x</p>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Monthly Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Budget Performance</CardTitle>
              <CardDescription>Planned vs actual spend with ROI</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyBudgetTrend}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} />
                  <YAxis
                    yAxisId="left"
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    tickFormatter={(v) => `$${v}M`}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    tickFormatter={(v) => `${v}x`}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                            <p className="font-semibold">{label}</p>
                            <div className="mt-2 space-y-1 text-sm">
                              <p className="text-blue-600">Planned: ${payload[0]?.value}M</p>
                              <p className="text-green-600">Actual: ${payload[1]?.value}M</p>
                              <p className="text-purple-600">ROI: {payload[2]?.value}x</p>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="planned" name="Planned" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  <Bar yAxisId="left" dataKey="actual" name="Actual" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Allocation Recommendations Tab */}
        <TabsContent value="allocation" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Budget Reallocation Recommendations</CardTitle>
                  <CardDescription>
                    AI-driven suggestions based on historical ROI and market trends
                  </CardDescription>
                </div>
                <Button size="sm">
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Apply All Recommendations
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b dark:border-slate-700">
                      <th className="pb-3 text-left text-sm font-medium text-slate-500">
                        Category / Brand
                      </th>
                      <th className="pb-3 text-left text-sm font-medium text-slate-500">
                        Retailer
                      </th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">
                        Current Budget
                      </th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">
                        Recommended
                      </th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">
                        Change
                      </th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">
                        Expected ROI
                      </th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">
                        Priority
                      </th>
                      <th className="pb-3 text-right text-sm font-medium text-slate-500">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {budgetAllocationData.map((allocation) => {
                      const change =
                        ((allocation.recommendedBudget - allocation.currentBudget) /
                          allocation.currentBudget) *
                        100;
                      const isIncrease = change > 0;

                      return (
                        <tr
                          key={allocation.id}
                          className="border-b dark:border-slate-700 last:border-0"
                        >
                          <td className="py-3">
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white">
                                {allocation.category}
                              </p>
                              <p className="text-sm text-slate-500">{allocation.brand}</p>
                            </div>
                          </td>
                          <td className="py-3 text-slate-600 dark:text-slate-400">
                            {allocation.retailer}
                          </td>
                          <td className="py-3 text-center">
                            ${(allocation.currentBudget / 1000).toFixed(0)}K
                          </td>
                          <td className="py-3 text-center font-medium">
                            ${(allocation.recommendedBudget / 1000).toFixed(0)}K
                          </td>
                          <td className="py-3 text-center">
                            <div
                              className={`inline-flex items-center gap-1 ${
                                isIncrease ? "text-green-600" : "text-red-600"
                              }`}
                            >
                              {isIncrease ? (
                                <ArrowUpRight className="h-4 w-4" />
                              ) : (
                                <ArrowDownRight className="h-4 w-4" />
                              )}
                              <span className="font-medium">
                                {isIncrease ? "+" : ""}
                                {change.toFixed(1)}%
                              </span>
                            </div>
                          </td>
                          <td className="py-3 text-center">
                            <span className="font-medium text-slate-900 dark:text-white">
                              {allocation.expectedROI}x
                            </span>
                          </td>
                          <td className="py-3 text-center">
                            <Badge
                              variant={
                                allocation.priority === "high"
                                  ? "destructive"
                                  : allocation.priority === "medium"
                                  ? "secondary"
                                  : "outline"
                              }
                            >
                              {allocation.priority}
                            </Badge>
                          </td>
                          <td className="py-3 text-right">
                            <Button variant="ghost" size="sm">
                              Apply
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Rationale Cards */}
          <div className="grid gap-4 lg:grid-cols-2">
            {budgetAllocationData.slice(0, 4).map((allocation) => (
              <Card key={allocation.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">
                        {allocation.brand} @ {allocation.retailer}
                      </h4>
                      <p className="text-sm text-slate-500">{allocation.category}</p>
                    </div>
                    <Badge
                      variant={allocation.variance > 0 ? "secondary" : "outline"}
                      className={
                        allocation.variance > 0
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }
                    >
                      {allocation.variance > 0 ? "+" : ""}
                      {allocation.variance.toFixed(1)}%
                    </Badge>
                  </div>
                  <div className="mt-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      <Lightbulb className="inline h-4 w-4 mr-1 text-amber-500" />
                      {allocation.rationale}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-slate-500">Expected ROI</span>
                    <span className="font-semibold text-green-600">
                      {allocation.expectedROI}x
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Strategy Guidelines Tab */}
        <TabsContent value="strategy" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Strategy Guidelines Cards */}
            <Card>
              <CardHeader>
                <CardTitle>Budget Allocation Guidelines</CardTitle>
                <CardDescription>
                  Strategic rules for promotional investment
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Minimum ROI Threshold</h4>
                    <Badge>1.5x</Badge>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    Promotions must achieve minimum 1.5x ROI to continue funding
                  </p>
                </div>

                <div className="rounded-lg border p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Max Single Retailer Share</h4>
                    <Badge>35%</Badge>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    No single retailer should receive more than 35% of total budget
                  </p>
                </div>

                <div className="rounded-lg border p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">E-commerce Investment Floor</h4>
                    <Badge>15%</Badge>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    Minimum 15% of budget allocated to digital channels
                  </p>
                </div>

                <div className="rounded-lg border p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Innovation Fund Reserve</h4>
                    <Badge>10%</Badge>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    10% reserved for testing new promotion formats
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Collaboration Notes */}
            <Card>
              <CardHeader>
                <CardTitle>Department Collaboration</CardTitle>
                <CardDescription>
                  Strategy alignment with Marketing, Commercial, and Finance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-900/20">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white text-sm font-medium">
                      M
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-900 dark:text-blue-100">
                        Marketing Input
                      </h4>
                      <p className="text-sm text-blue-700 dark:text-blue-300">
                        Brand building focus on Q2 for new product launch
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-900/20">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white text-sm font-medium">
                      C
                    </div>
                    <div>
                      <h4 className="font-medium text-green-900 dark:text-green-100">
                        Commercial Strategy
                      </h4>
                      <p className="text-sm text-green-700 dark:text-green-300">
                        Priority on Walmart and Target partnership growth
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-purple-200 bg-purple-50 p-4 dark:border-purple-900 dark:bg-purple-900/20">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 text-white text-sm font-medium">
                      F
                    </div>
                    <div>
                      <h4 className="font-medium text-purple-900 dark:text-purple-100">
                        Finance Guidelines
                      </h4>
                      <p className="text-sm text-purple-700 dark:text-purple-300">
                        Maintain 25% gross margin after trade spend
                      </p>
                    </div>
                  </div>
                </div>

                <Button className="w-full" variant="outline">
                  Schedule Strategy Review Meeting
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
