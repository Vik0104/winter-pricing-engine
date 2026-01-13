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
  AreaChart,
  Area,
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
  ComposedChart,
} from "recharts";
import {
  Sparkles,
  CalendarDays,
  TrendingUp,
  Target,
  BarChart3,
  Download,
  Play,
  Pause,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Calculator,
} from "lucide-react";

import {
  promoCalendarEvents,
  optimizationScenarios,
  promoEffectivenessData,
  promoSummaryStats,
} from "@/features/promotions/data/mock-data";

// Calendar heatmap data (weekly promo intensity)
const calendarHeatmapData = [
  { week: "W1", promos: 3, spend: 180, roi: 2.4 },
  { week: "W2", promos: 5, spend: 250, roi: 2.1 },
  { week: "W3", promos: 2, spend: 120, roi: 2.8 },
  { week: "W4", promos: 4, spend: 200, roi: 2.3 },
  { week: "W5", promos: 6, spend: 320, roi: 1.9 },
  { week: "W6", promos: 3, spend: 160, roi: 2.6 },
  { week: "W7", promos: 4, spend: 210, roi: 2.2 },
  { week: "W8", promos: 5, spend: 280, roi: 2.0 },
];

// ROI simulation data
const roiSimulationData = [
  { discount: 10, lift: 15, roi: 1.8, revenue: 850 },
  { discount: 15, lift: 25, roi: 2.2, revenue: 1100 },
  { discount: 20, lift: 38, roi: 2.6, revenue: 1400 },
  { discount: 25, lift: 48, roi: 2.4, revenue: 1550 },
  { discount: 30, lift: 55, roi: 2.0, revenue: 1600 },
  { discount: 35, lift: 60, roi: 1.6, revenue: 1580 },
  { discount: 40, lift: 62, roi: 1.2, revenue: 1500 },
];

// Event analysis summary
const eventAnalysisSummary = [
  { event: "Super Bowl", type: "Major Sporting", avgLift: 52, avgROI: 2.8, frequency: 1 },
  { event: "Back to School", type: "Seasonal", avgLift: 35, avgROI: 2.4, frequency: 1 },
  { event: "Holiday Season", type: "Seasonal", avgLift: 65, avgROI: 2.1, frequency: 1 },
  { event: "Memorial Day", type: "Holiday", avgLift: 42, avgROI: 2.6, frequency: 1 },
  { event: "Labor Day", type: "Holiday", avgLift: 38, avgROI: 2.5, frequency: 1 },
];

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function OptimizePromotionsPage() {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const { optimization } = promoSummaryStats;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Optimize Promotions
          </h1>
          <p className="mt-1 text-slate-500">
            Retrieve promo calendar, analyze events, and estimate ROI
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Calendar
          </Button>
          <Button size="sm">
            <Sparkles className="mr-2 h-4 w-4" />
            Run Optimization
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Active Promotions"
          value={promoCalendarEvents.filter((e) => e.status === "APPROVED").length.toString()}
          icon={CalendarDays}
        />
        <KPICard
          title="Potential ROI Improvement"
          value={`+${optimization.potentialImprovement}`}
          unit="%"
          trend="up"
          trendPositive={true}
          icon={TrendingUp}
        />
        <KPICard
          title="Recommendations"
          value={optimization.recommendationsCount.toString()}
          change={optimization.recommendationsCount - optimization.implementedCount}
          changeLabel="pending"
          trend="up"
          trendPositive={false}
          icon={Lightbulb}
        />
        <KPICard
          title="Avg Event ROI"
          value="2.4"
          unit="x"
          change={8}
          changeLabel="vs target"
          trend="up"
          trendPositive={true}
          icon={Target}
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="calendar" className="space-y-4">
        <TabsList>
          <TabsTrigger value="calendar">Promo Calendar</TabsTrigger>
          <TabsTrigger value="events">Event Analysis</TabsTrigger>
          <TabsTrigger value="roi">ROI Estimator</TabsTrigger>
        </TabsList>

        {/* Promo Calendar Tab */}
        <TabsContent value="calendar" className="space-y-6">
          {/* Calendar Intensity Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Promotional Intensity Calendar</CardTitle>
              <CardDescription>
                Weekly promotional activity and performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={calendarHeatmapData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="week" tick={{ fill: "#64748b", fontSize: 11 }} />
                  <YAxis
                    yAxisId="left"
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    tickFormatter={(v) => `$${v}K`}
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
                        const data = calendarHeatmapData.find((d) => d.week === label);
                        return (
                          <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                            <p className="font-semibold">{label}</p>
                            <div className="mt-2 space-y-1 text-sm">
                              <p>Active Promos: {data?.promos}</p>
                              <p>Spend: ${data?.spend}K</p>
                              <p>Avg ROI: {data?.roi}x</p>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="spend" name="Spend ($K)" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="roi" name="ROI" stroke="#10B981" strokeWidth={2} dot={{ fill: "#10B981" }} />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Upcoming Events List */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Promotional Events</CardTitle>
                  <CardDescription>Scheduled and planned promotions</CardDescription>
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Events</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {promoCalendarEvents.map((event) => (
                  <div
                    key={event.id}
                    className="rounded-lg border p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                            event.status === "APPROVED"
                              ? "bg-green-100 text-green-600"
                              : event.status === "PENDING_APPROVAL"
                              ? "bg-amber-100 text-amber-600"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {event.status === "APPROVED" ? (
                            <CheckCircle2 className="h-6 w-6" />
                          ) : event.status === "PENDING_APPROVAL" ? (
                            <Clock className="h-6 w-6" />
                          ) : (
                            <AlertTriangle className="h-6 w-6" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900 dark:text-white">
                            {event.name}
                          </h4>
                          <p className="text-sm text-slate-500">
                            {event.retailer} • {event.format}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1">
                            {event.brands.slice(0, 3).map((brand) => (
                              <Badge key={brand} variant="outline" className="text-xs">
                                {brand}
                              </Badge>
                            ))}
                            {event.brands.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{event.brands.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-sm text-slate-500">
                            {event.startDate} - {event.endDate}
                          </p>
                          <p className="text-sm font-medium">
                            {event.mechanic}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-green-600">
                            {event.expectedROI}x
                          </p>
                          <p className="text-xs text-slate-500">Expected ROI</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-slate-900 dark:text-white">
                            +{event.expectedLift}%
                          </p>
                          <p className="text-xs text-slate-500">Expected Lift</p>
                        </div>
                        <Badge
                          variant={
                            event.status === "APPROVED"
                              ? "secondary"
                              : event.status === "PENDING_APPROVAL"
                              ? "outline"
                              : "secondary"
                          }
                          className={
                            event.status === "APPROVED"
                              ? "bg-green-100 text-green-700"
                              : event.status === "PENDING_APPROVAL"
                              ? "bg-amber-100 text-amber-700"
                              : ""
                          }
                        >
                          {event.status.replace("_", " ")}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Event Analysis Tab */}
        <TabsContent value="events" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Event Type Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Event Type Performance</CardTitle>
                <CardDescription>Average ROI and lift by event type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={eventAnalysisSummary} layout="vertical" margin={{ left: 100 }}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      type="number"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      domain={[0, 3.5]}
                      tickFormatter={(v) => `${v}x`}
                    />
                    <YAxis
                      type="category"
                      dataKey="event"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                    />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = eventAnalysisSummary.find((d) => d.event === label);
                          return (
                            <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                              <p className="font-semibold">{label}</p>
                              <p className="text-sm text-slate-500">{data?.type}</p>
                              <div className="mt-2 space-y-1 text-sm">
                                <p>Avg ROI: {data?.avgROI}x</p>
                                <p>Avg Lift: {data?.avgLift}%</p>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="avgROI" name="Avg ROI" radius={[0, 4, 4, 0]}>
                      {eventAnalysisSummary.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Historical Performance by Promotion */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Promotion Performance</CardTitle>
                <CardDescription>ROI and lift from completed promotions</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={promoEffectivenessData.slice(0, 5)}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      dataKey="promoName"
                      tick={{ fill: "#64748b", fontSize: 10 }}
                      angle={-20}
                      textAnchor="end"
                      height={80}
                      interval={0}
                      tickFormatter={(v) => v.substring(0, 15) + "..."}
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
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = promoEffectivenessData.find((d) => d.promoName === label);
                          return (
                            <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                              <p className="font-semibold">{label}</p>
                              <div className="mt-2 space-y-1 text-sm">
                                <p>ROI: {data?.roi}x</p>
                                <p>Lift: {data?.liftPercent}%</p>
                                <p>Cannibalization: {data?.cannibalization}%</p>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Legend />
                    <Bar yAxisId="left" dataKey="roi" name="ROI" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="right" dataKey="liftPercent" name="Lift %" fill="#10B981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Optimization Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Optimization Scenarios</CardTitle>
              <CardDescription>
                AI-generated scenarios for promotional improvement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {optimizationScenarios.map((scenario) => (
                  <div
                    key={scenario.id}
                    className={`rounded-lg border p-4 cursor-pointer transition-colors ${
                      selectedScenario === scenario.id
                        ? "border-blue-500 bg-blue-50/50 dark:bg-blue-900/20"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    }`}
                    onClick={() => setSelectedScenario(scenario.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-slate-900 dark:text-white">
                            {scenario.name}
                          </h4>
                          <Badge
                            variant={
                              scenario.status === "ready"
                                ? "secondary"
                                : scenario.status === "analyzing"
                                ? "outline"
                                : "secondary"
                            }
                            className={
                              scenario.status === "ready"
                                ? "bg-green-100 text-green-700"
                                : ""
                            }
                          >
                            {scenario.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-500 mt-1">
                          {scenario.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="text-center">
                          <p className="text-lg font-bold text-slate-400">
                            {scenario.baselineROI}x
                          </p>
                          <p className="text-xs text-slate-500">Current</p>
                        </div>
                        <ArrowRight className="h-5 w-5 text-slate-400" />
                        <div className="text-center">
                          <p className="text-lg font-bold text-green-600">
                            {scenario.optimizedROI}x
                          </p>
                          <p className="text-xs text-slate-500">Optimized</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-blue-600">
                            +{scenario.improvement}%
                          </p>
                          <p className="text-xs text-slate-500">Improvement</p>
                        </div>
                        <Button
                          size="sm"
                          variant={scenario.status === "ready" ? "default" : "outline"}
                          disabled={scenario.status !== "ready"}
                        >
                          {scenario.status === "ready" ? "Apply" : "Analyzing..."}
                        </Button>
                      </div>
                    </div>
                    {scenario.recommendations.length > 0 && selectedScenario === scenario.id && (
                      <div className="mt-4 pt-4 border-t">
                        <h5 className="text-sm font-medium text-slate-500 mb-2">
                          Key Recommendations
                        </h5>
                        <div className="space-y-2">
                          {scenario.recommendations.map((rec) => (
                            <div
                              key={rec.id}
                              className="flex items-center justify-between rounded-lg bg-slate-50 p-3 dark:bg-slate-800"
                            >
                              <div className="flex items-center gap-2">
                                <Badge
                                  className={
                                    rec.action === "increase"
                                      ? "bg-green-100 text-green-700"
                                      : "bg-red-100 text-red-700"
                                  }
                                >
                                  {rec.action}
                                </Badge>
                                <span className="text-sm">
                                  {rec.brand} @ {rec.retailer}
                                </span>
                              </div>
                              <div className="flex items-center gap-4 text-sm">
                                <span className="text-slate-500">
                                  ${(rec.currentValue / 1000).toFixed(0)}K → $
                                  {(rec.recommendedValue / 1000).toFixed(0)}K
                                </span>
                                <span className="text-green-600 font-medium">
                                  +${(rec.expectedImpact / 1000).toFixed(0)}K impact
                                </span>
                                <Badge variant="outline">{rec.confidence}% confidence</Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ROI Estimator Tab */}
        <TabsContent value="roi" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* ROI Curve */}
            <Card>
              <CardHeader>
                <CardTitle>ROI Simulation Curve</CardTitle>
                <CardDescription>
                  Expected ROI at different discount depths
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={roiSimulationData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      dataKey="discount"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      tickFormatter={(v) => `${v}%`}
                      label={{ value: "Discount Depth (%)", position: "bottom", offset: 0 }}
                    />
                    <YAxis
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      tickFormatter={(v) => `${v}x`}
                      label={{ value: "ROI", angle: -90, position: "insideLeft" }}
                    />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = roiSimulationData.find((d) => d.discount === label);
                          return (
                            <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                              <p className="font-semibold">{label}% Discount</p>
                              <div className="mt-2 space-y-1 text-sm">
                                <p>Expected ROI: {data?.roi}x</p>
                                <p>Sales Lift: {data?.lift}%</p>
                                <p>Revenue: ${data?.revenue}K</p>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <defs>
                      <linearGradient id="roiGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area
                      type="monotone"
                      dataKey="roi"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      fill="url(#roiGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="mt-4 flex items-center justify-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                    <span>Optimal Zone (15-25%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-amber-500" />
                    <span>Diminishing Returns ({">"}30%)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* ROI Calculator */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Quick ROI Calculator
                </CardTitle>
                <CardDescription>
                  Estimate promotion impact with key parameters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Promotion Type
                    </label>
                    <Select defaultValue="tpr">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tpr">Temporary Price Reduction</SelectItem>
                        <SelectItem value="bogo">Buy One Get One</SelectItem>
                        <SelectItem value="display">Display Only</SelectItem>
                        <SelectItem value="feature">Feature Ad</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Discount Depth
                    </label>
                    <Select defaultValue="20">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10%</SelectItem>
                        <SelectItem value="15">15%</SelectItem>
                        <SelectItem value="20">20%</SelectItem>
                        <SelectItem value="25">25%</SelectItem>
                        <SelectItem value="30">30%</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Duration (weeks)
                    </label>
                    <Select defaultValue="2">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 week</SelectItem>
                        <SelectItem value="2">2 weeks</SelectItem>
                        <SelectItem value="3">3 weeks</SelectItem>
                        <SelectItem value="4">4 weeks</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
                  <h4 className="text-sm font-medium text-slate-500 mb-4">
                    Estimated Results
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-green-600">2.6x</p>
                      <p className="text-sm text-slate-500">Expected ROI</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-blue-600">+38%</p>
                      <p className="text-sm text-slate-500">Sales Lift</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">
                        $142K
                      </p>
                      <p className="text-sm text-slate-500">Incremental Revenue</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-amber-600">12%</p>
                      <p className="text-sm text-slate-500">Est. Cannibalization</p>
                    </div>
                  </div>
                </div>

                <Button className="w-full">
                  <Play className="mr-2 h-4 w-4" />
                  Run Detailed Simulation
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Impact Insights */}
          <Card>
            <CardHeader>
              <CardTitle>Optimization Insights</CardTitle>
              <CardDescription>
                Key findings from ROI analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 lg:grid-cols-3">
                <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-900/20">
                  <Lightbulb className="h-5 w-5 text-green-600 mb-2" />
                  <h4 className="font-medium text-green-900 dark:text-green-100">
                    Optimal Discount Range
                  </h4>
                  <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                    15-25% discount depth delivers the highest ROI (2.2-2.6x) across most categories
                  </p>
                </div>
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-900/20">
                  <Target className="h-5 w-5 text-blue-600 mb-2" />
                  <h4 className="font-medium text-blue-900 dark:text-blue-100">
                    Best Performing Events
                  </h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    Holiday and major sporting events show 20-30% higher ROI than regular promotions
                  </p>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-900/20">
                  <AlertTriangle className="h-5 w-5 text-amber-600 mb-2" />
                  <h4 className="font-medium text-amber-900 dark:text-amber-100">
                    Watch Out
                  </h4>
                  <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                    Discounts above 30% show diminishing returns with increased cannibalization
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
