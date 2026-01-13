"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Megaphone,
  Calendar,
  Search,
  Plus,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Percent,
  BarChart3,
  Target,
  Clock,
  CheckCircle,
  AlertTriangle,
  Play,
  Pause,
  ChevronRight,
  Filter,
} from "lucide-react";
import dynamic from "next/dynamic";

import { promoScenarios } from "@/features/pricing/data/scenarios-mock-data";

const BarChart = dynamic(
  () => import("recharts").then((mod) => mod.BarChart),
  { ssr: false }
);
const Bar = dynamic(
  () => import("recharts").then((mod) => mod.Bar),
  { ssr: false }
);
const LineChart = dynamic(
  () => import("recharts").then((mod) => mod.LineChart),
  { ssr: false }
);
const Line = dynamic(
  () => import("recharts").then((mod) => mod.Line),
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

// Mock promo effectiveness data
const promoEffectiveness = [
  { month: "Jan", planned: 120, actual: 115, roi: 2.8 },
  { month: "Feb", planned: 135, actual: 142, roi: 3.2 },
  { month: "Mar", planned: 145, actual: 138, roi: 2.9 },
  { month: "Apr", planned: 160, actual: 155, roi: 3.1 },
  { month: "May", planned: 175, actual: 168, roi: 2.7 },
  { month: "Jun", planned: 190, actual: 185, roi: 3.0 },
];

const promoTypePerformance = [
  { type: "Price Discount", count: 45, avgROI: 2.8, avgLift: 15.2 },
  { type: "Bundle Offer", count: 23, avgROI: 3.5, avgLift: 22.1 },
  { type: "BOGO", count: 18, avgROI: 2.1, avgLift: 28.5 },
  { type: "Loyalty Points", count: 32, avgROI: 4.2, avgLift: 8.5 },
  { type: "Flash Sale", count: 12, avgROI: 1.8, avgLift: 35.2 },
];

const upcomingPromos = [
  {
    id: "promo-1",
    name: "Summer Refresh Campaign",
    type: "Price Discount",
    startDate: "2025-01-20",
    endDate: "2025-02-15",
    status: "scheduled",
    products: 45,
    projectedLift: 18.5,
    projectedROI: 3.2,
    budget: 250000000,
  },
  {
    id: "promo-2",
    name: "Energy Drink Launch Bundle",
    type: "Bundle Offer",
    startDate: "2025-01-25",
    endDate: "2025-02-28",
    status: "draft",
    products: 12,
    projectedLift: 25.2,
    projectedROI: 3.8,
    budget: 180000000,
  },
  {
    id: "promo-3",
    name: "Weekend Flash Sale",
    type: "Flash Sale",
    startDate: "2025-01-18",
    endDate: "2025-01-19",
    status: "active",
    products: 28,
    projectedLift: 42.0,
    projectedROI: 1.5,
    budget: 50000000,
  },
  {
    id: "promo-4",
    name: "Loyalty Member Exclusive",
    type: "Loyalty Points",
    startDate: "2025-02-01",
    endDate: "2025-02-28",
    status: "pending_approval",
    products: 150,
    projectedLift: 12.5,
    projectedROI: 4.5,
    budget: 320000000,
  },
];

export default function PromoPlanning() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredPromos = upcomingPromos.filter((promo) => {
    const matchesSearch = promo.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || promo.status === statusFilter;
    const matchesType = typeFilter === "all" || promo.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const activePromos = upcomingPromos.filter((p) => p.status === "active").length;
  const scheduledPromos = upcomingPromos.filter((p) => p.status === "scheduled").length;
  const pendingPromos = upcomingPromos.filter((p) => p.status === "pending_approval").length;
  const totalBudget = upcomingPromos.reduce((sum, p) => sum + p.budget, 0);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-700">Active</Badge>;
      case "scheduled":
        return <Badge className="bg-blue-100 text-blue-700">Scheduled</Badge>;
      case "draft":
        return <Badge variant="outline" className="text-slate-500">Draft</Badge>;
      case "pending_approval":
        return <Badge className="bg-amber-100 text-amber-700">Pending Approval</Badge>;
      case "completed":
        return <Badge className="bg-slate-100 text-slate-700">Completed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <Play className="h-4 w-4 text-green-500" />;
      case "scheduled":
        return <Clock className="h-4 w-4 text-blue-500" />;
      case "pending_approval":
        return <AlertTriangle className="h-4 w-4 text-amber-500" />;
      case "completed":
        return <CheckCircle className="h-4 w-4 text-slate-400" />;
      default:
        return <Pause className="h-4 w-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Promo Planning</h1>
          <p className="mt-1 text-slate-500">
            Plan, assess, and optimize promotional campaigns
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Promotion
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                <Megaphone className="h-5 w-5 text-slate-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{upcomingPromos.length}</p>
                <p className="text-sm text-slate-500">Total Promos</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                <Play className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{activePromos}</p>
                <p className="text-sm text-slate-500">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">{scheduledPromos}</p>
                <p className="text-sm text-slate-500">Scheduled</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">{pendingPromos}</p>
                <p className="text-sm text-slate-500">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <DollarSign className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-600">
                  {(totalBudget / 1000000).toFixed(0)}M
                </p>
                <p className="text-sm text-slate-500">Total Budget</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="upcoming">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming Promotions</TabsTrigger>
          <TabsTrigger value="performance">Performance Analysis</TabsTrigger>
          <TabsTrigger value="assessment">Promo Assessment</TabsTrigger>
        </TabsList>

        {/* Upcoming Promotions Tab */}
        <TabsContent value="upcoming" className="mt-4 space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    placeholder="Search promotions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="pending_approval">Pending Approval</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Price Discount">Price Discount</SelectItem>
                    <SelectItem value="Bundle Offer">Bundle Offer</SelectItem>
                    <SelectItem value="BOGO">BOGO</SelectItem>
                    <SelectItem value="Loyalty Points">Loyalty Points</SelectItem>
                    <SelectItem value="Flash Sale">Flash Sale</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Promo Cards */}
          <div className="space-y-4">
            {filteredPromos.map((promo) => (
              <Card key={promo.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      {getStatusIcon(promo.status)}
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-slate-900 dark:text-white">
                            {promo.name}
                          </h3>
                          {getStatusBadge(promo.status)}
                          <Badge variant="outline">{promo.type}</Badge>
                        </div>
                        <p className="text-sm text-slate-500 mt-1">
                          {(() => { const d = new Date(promo.startDate); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`; })()} - {(() => { const d = new Date(promo.endDate); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`; })()}
                          {" | "}
                          {promo.products} products
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-4 mt-4 pt-4 border-t dark:border-slate-700">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Projected Lift</p>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="font-semibold text-green-600">
                          +{promo.projectedLift}%
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Expected ROI</p>
                      <div className="flex items-center gap-1">
                        <Target className="h-4 w-4 text-blue-500" />
                        <span className="font-semibold text-blue-600">
                          {promo.projectedROI}x
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Budget</p>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {(promo.budget / 1000000).toFixed(0)}M USD
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Duration</p>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {Math.ceil(
                          (new Date(promo.endDate).getTime() - new Date(promo.startDate).getTime()) /
                            (1000 * 60 * 60 * 24)
                        )}{" "}
                        days
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Performance Analysis Tab */}
        <TabsContent value="performance" className="mt-4 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Promo Spend vs Actual */}
            <Card>
              <CardHeader>
                <CardTitle>Promotional Spend vs Actual</CardTitle>
                <CardDescription>Planned vs actual promotional revenue (M USD)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={promoEffectiveness}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="planned" fill="#3b82f6" name="Planned" />
                      <Bar dataKey="actual" fill="#22c55e" name="Actual" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* ROI Trend */}
            <Card>
              <CardHeader>
                <CardTitle>ROI Trend</CardTitle>
                <CardDescription>Monthly promotional ROI performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={promoEffectiveness}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[0, 5]} />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="roi"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                        name="ROI"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Promo Type Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Performance by Promo Type</CardTitle>
              <CardDescription>Average ROI and sales lift by promotion type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b dark:border-slate-700">
                      <th className="text-left py-3 px-4 font-medium text-slate-500">Promo Type</th>
                      <th className="text-right py-3 px-4 font-medium text-slate-500">Count</th>
                      <th className="text-right py-3 px-4 font-medium text-slate-500">Avg ROI</th>
                      <th className="text-right py-3 px-4 font-medium text-slate-500">Avg Lift</th>
                      <th className="py-3 px-4 font-medium text-slate-500">Performance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {promoTypePerformance.map((type) => (
                      <tr key={type.type} className="border-b dark:border-slate-700">
                        <td className="py-3 px-4 font-medium text-slate-900 dark:text-white">
                          {type.type}
                        </td>
                        <td className="text-right py-3 px-4">{type.count}</td>
                        <td className="text-right py-3 px-4">
                          <span className={type.avgROI >= 3 ? "text-green-600" : "text-amber-600"}>
                            {type.avgROI}x
                          </span>
                        </td>
                        <td className="text-right py-3 px-4">
                          <span className="text-blue-600">+{type.avgLift}%</span>
                        </td>
                        <td className="py-3 px-4">
                          <Progress value={type.avgROI * 25} className="h-2 w-24" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Promo Assessment Tab */}
        <TabsContent value="assessment" className="mt-4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Promo Scenario Assessment</CardTitle>
              <CardDescription>Evaluate and compare promotional scenarios</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {promoScenarios.map((scenario) => (
                  <div
                    key={scenario.id}
                    className="flex items-start justify-between p-4 rounded-lg border dark:border-slate-700"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {scenario.name}
                        </h3>
                        <Badge variant="outline">{scenario.type}</Badge>
                        <Badge
                          className={
                            scenario.status === "active"
                              ? "bg-green-100 text-green-700"
                              : scenario.status === "approved"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-amber-100 text-amber-700"
                          }
                        >
                          {scenario.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-500 mb-3">{scenario.description}</p>
                      <div className="grid gap-4 sm:grid-cols-4">
                        <div>
                          <p className="text-xs text-slate-500">Revenue Impact</p>
                          <p className="font-semibold text-green-600">
                            +{(scenario.projectedMetrics.revenueImpact / 1000000000).toFixed(1)}B USD
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Margin Impact</p>
                          <p
                            className={`font-semibold ${
                              scenario.projectedMetrics.marginImpact >= 0
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {scenario.projectedMetrics.marginImpact >= 0 ? "+" : ""}
                            {scenario.projectedMetrics.marginImpact}%
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Volume Impact</p>
                          <p
                            className={`font-semibold ${
                              scenario.projectedMetrics.volumeImpact >= 0
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {scenario.projectedMetrics.volumeImpact >= 0 ? "+" : ""}
                            {scenario.projectedMetrics.volumeImpact}%
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Confidence</p>
                          <Badge
                            className={
                              scenario.projectedMetrics.confidence >= 80
                                ? "bg-green-100 text-green-700"
                                : "bg-amber-100 text-amber-700"
                            }
                          >
                            {scenario.projectedMetrics.confidence}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Assessment Guidelines */}
          <Card>
            <CardHeader>
              <CardTitle>Assessment Guidelines</CardTitle>
              <CardDescription>Key factors for evaluating promotional effectiveness</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <Target className="h-6 w-6 text-green-600 mb-2" />
                  <h4 className="font-medium text-slate-900 dark:text-white">ROI Target</h4>
                  <p className="text-sm text-slate-500 mt-1">
                    Minimum 2.5x return on promotional investment
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                  <TrendingUp className="h-6 w-6 text-blue-600 mb-2" />
                  <h4 className="font-medium text-slate-900 dark:text-white">Lift Target</h4>
                  <p className="text-sm text-slate-500 mt-1">
                    Minimum 10% incremental sales lift during promo period
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                  <Percent className="h-6 w-6 text-amber-600 mb-2" />
                  <h4 className="font-medium text-slate-900 dark:text-white">Margin Floor</h4>
                  <p className="text-sm text-slate-500 mt-1">
                    Maintain minimum 15% gross margin during promotions
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
                  <BarChart3 className="h-6 w-6 text-purple-600 mb-2" />
                  <h4 className="font-medium text-slate-900 dark:text-white">Cannibalization</h4>
                  <p className="text-sm text-slate-500 mt-1">
                    Monitor cross-product impact, limit to 20% max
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
