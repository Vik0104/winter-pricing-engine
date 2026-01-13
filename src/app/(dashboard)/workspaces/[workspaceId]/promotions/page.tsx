"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import {
  AreaChart,
  Area,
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
} from "recharts";
import {
  Database,
  LineChart,
  Wallet,
  Sparkles,
  ClipboardList,
  TrendingUp,
  DollarSign,
  Target,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";

import {
  promoEngineKPIs,
  promoSummaryStats,
  promoEffectivenessData,
  promoCalendarEvents,
} from "@/features/promotions/data/mock-data";

// Workflow stages based on Periscope Promotion Advisor
const workflowStages = [
  {
    id: 1,
    title: "Collect Data",
    description: "Cleanse and validate data",
    icon: Database,
    status: "complete",
    score: 87,
  },
  {
    id: 2,
    title: "Strategic Analysis",
    description: "Analyze macro effectiveness",
    icon: LineChart,
    status: "complete",
    score: 92,
  },
  {
    id: 3,
    title: "Budget Allocation",
    description: "Define strategy guidelines",
    icon: Wallet,
    status: "in_progress",
    score: 65,
  },
  {
    id: 4,
    title: "Optimize Promos",
    description: "Find optimal events & ROI",
    icon: Sparkles,
    status: "pending",
    score: null,
  },
  {
    id: 5,
    title: "Plan Promotions",
    description: "Build & approve plans",
    icon: ClipboardList,
    status: "pending",
    score: null,
  },
];

// ROI trend data
const roiTrendData = [
  { month: "Jul", roi: 2.1, spend: 1.8 },
  { month: "Aug", roi: 2.3, spend: 2.0 },
  { month: "Sep", roi: 2.0, spend: 2.2 },
  { month: "Oct", roi: 2.4, spend: 1.9 },
  { month: "Nov", roi: 2.6, spend: 2.1 },
  { month: "Dec", roi: 2.8, spend: 2.5 },
  { month: "Jan", roi: 2.4, spend: 2.0 },
];

// Category performance data
const categoryPerformanceData = [
  { name: "Beverages", roi: 2.8, spend: 35, color: "#3B82F6" },
  { name: "Snacks", roi: 1.9, spend: 25, color: "#10B981" },
  { name: "Cereal", roi: 3.3, spend: 18, color: "#F59E0B" },
  { name: "Dairy", roi: 1.4, spend: 12, color: "#EF4444" },
  { name: "Personal Care", roi: 4.2, spend: 10, color: "#8B5CF6" },
];

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function PromotionEngineOverviewPage() {
  const { dataQuality, effectiveness, budget, optimization } = promoSummaryStats;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Promotion Engine
          </h1>
          <p className="mt-1 text-slate-500">
            Trade Promotion Management & Optimization Platform
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            View Reports
          </Button>
          <Button size="sm">
            Create Promotion
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {promoEngineKPIs.slice(0, 4).map((kpi, idx) => (
          <KPICard
            key={idx}
            title={kpi.title}
            value={kpi.value.toString()}
            unit={kpi.unit}
            change={kpi.change}
            changeLabel={kpi.changeLabel}
            trend={kpi.trend}
            trendPositive={kpi.trendPositive}
            icon={idx === 0 ? DollarSign : idx === 1 ? TrendingUp : idx === 2 ? Target : CheckCircle2}
          />
        ))}
      </div>

      {/* Workflow Pipeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-orange-600" />
            Promotion Planning Workflow
          </CardTitle>
          <CardDescription>
            Follow the Periscope methodology for trade promotion excellence
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            {workflowStages.map((stage, idx) => {
              const Icon = stage.icon;
              const isComplete = stage.status === "complete";
              const isInProgress = stage.status === "in_progress";

              return (
                <React.Fragment key={stage.id}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-xl ${
                        isComplete
                          ? "bg-green-100 text-green-600"
                          : isInProgress
                          ? "bg-orange-100 text-orange-600"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h4 className="mt-2 text-sm font-medium text-slate-900 dark:text-white">
                      {stage.title}
                    </h4>
                    <p className="text-xs text-slate-500 text-center max-w-[120px]">
                      {stage.description}
                    </p>
                    {stage.score !== null && (
                      <Badge
                        variant={isComplete ? "secondary" : "outline"}
                        className="mt-1"
                      >
                        {stage.score}% complete
                      </Badge>
                    )}
                  </div>
                  {idx < workflowStages.length - 1 && (
                    <ArrowRight className="h-5 w-5 text-slate-300 mx-2" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Main Content Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* ROI Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Promotion ROI Trend</CardTitle>
            <CardDescription>Monthly ROI performance and spend</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={roiTrendData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  tickFormatter={(v) => `${v}x`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  tickFormatter={(v) => `$${v}M`}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
                          <p className="font-semibold">{label}</p>
                          <div className="mt-2 space-y-1 text-sm">
                            <p className="text-blue-600">ROI: {payload[0]?.value}x</p>
                            <p className="text-green-600">Spend: ${payload[1]?.value}M</p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="roi"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.2}
                  strokeWidth={2}
                  name="ROI"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="spend"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.1}
                  strokeWidth={2}
                  name="Spend"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Category ROI Performance</CardTitle>
            <CardDescription>ROI by category with spend allocation</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={categoryPerformanceData}
                layout="vertical"
                margin={{ left: 80 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  type="number"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  tickFormatter={(v) => `${v}x`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const data = categoryPerformanceData.find((d) => d.name === label);
                      return (
                        <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
                          <p className="font-semibold">{label}</p>
                          <div className="mt-2 space-y-1 text-sm">
                            <p>ROI: {data?.roi}x</p>
                            <p>Spend Share: {data?.spend}%</p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="roi" radius={[0, 4, 4, 0]}>
                  {categoryPerformanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Summary Cards Row */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Data Quality Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Database className="h-4 w-4 text-blue-600" />
              Data Quality
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold">{dataQuality.overallScore}%</span>
              <Badge variant={dataQuality.overallScore >= 85 ? "secondary" : "destructive"}>
                {dataQuality.overallScore >= 85 ? "Healthy" : "Needs Attention"}
              </Badge>
            </div>
            <Progress value={dataQuality.overallScore} className="h-2" />
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-lg font-semibold text-green-600">{dataQuality.healthySources}</p>
                <p className="text-xs text-slate-500">Healthy</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-amber-600">{dataQuality.warningsSources}</p>
                <p className="text-xs text-slate-500">Warnings</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-red-600">{dataQuality.errorSources}</p>
                <p className="text-xs text-slate-500">Errors</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Effectiveness Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              Effectiveness
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold">{effectiveness.avgROI}x</span>
              <Badge variant="secondary">Avg ROI</Badge>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Total Promotions</span>
                <span className="font-medium">{effectiveness.totalPromotions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Avg Lift</span>
                <span className="font-medium">{effectiveness.avgLift}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Cannibalization</span>
                <span className="font-medium text-amber-600">{effectiveness.avgCannibalization}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Budget Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Wallet className="h-4 w-4 text-purple-600" />
              Budget Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold">{budget.utilizationRate}%</span>
              <Badge variant="secondary">Utilized</Badge>
            </div>
            <Progress value={budget.utilizationRate} className="h-2" />
            <div className="mt-3 space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Total Budget</span>
                <span className="font-medium">${(budget.totalBudget / 1000000).toFixed(1)}M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Remaining</span>
                <span className="font-medium text-green-600">${(budget.remaining / 1000000).toFixed(1)}M</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Optimization Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-orange-600" />
              Optimization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold">+{optimization.potentialImprovement}%</span>
              <Badge variant="secondary">Potential</Badge>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Recommendations</span>
                <span className="font-medium">{optimization.recommendationsCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Implemented</span>
                <span className="font-medium text-green-600">{optimization.implementedCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pending</span>
                <span className="font-medium text-amber-600">
                  {optimization.recommendationsCount - optimization.implementedCount}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Promotions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Upcoming Promotions</CardTitle>
              <CardDescription>Next scheduled promotional events</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View Calendar
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {promoCalendarEvents.slice(0, 4).map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between rounded-lg border p-4 dark:border-slate-700"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      event.status === "APPROVED"
                        ? "bg-green-100 text-green-600"
                        : event.status === "PENDING_APPROVAL"
                        ? "bg-amber-100 text-amber-600"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {event.status === "APPROVED" ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : event.status === "PENDING_APPROVAL" ? (
                      <Clock className="h-5 w-5" />
                    ) : (
                      <AlertTriangle className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-white">
                      {event.name}
                    </h4>
                    <p className="text-sm text-slate-500">
                      {event.retailer} • {event.startDate} to {event.endDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      {event.expectedROI}x ROI
                    </p>
                    <p className="text-xs text-slate-500">
                      +{event.expectedLift}% lift expected
                    </p>
                  </div>
                  <Badge
                    variant={
                      event.status === "APPROVED"
                        ? "secondary"
                        : event.status === "PENDING_APPROVAL"
                        ? "outline"
                        : "secondary"
                    }
                  >
                    {event.status.replace("_", " ")}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
