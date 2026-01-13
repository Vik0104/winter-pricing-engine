"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  GitBranch,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Percent,
  BarChart3,
  Target,
  AlertTriangle,
  CheckCircle,
  Clock,
  Calendar,
  Send,
  FileText,
  Play,
  Copy,
  Edit,
} from "lucide-react";
import dynamic from "next/dynamic";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { scenarios } from "@/features/pricing/data/scenarios-mock-data";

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

export default function ScenarioDetailPage() {
  const params = useParams();
  const workspaceId = useWorkspaceId();
  const scenarioId = params.scenarioId as string;

  const scenario = scenarios.find((s) => s.id === scenarioId);

  if (!scenario) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <AlertTriangle className="h-12 w-12 text-amber-500 mb-4" />
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Scenario Not Found</h2>
        <p className="text-slate-500 mt-2">The requested scenario could not be found.</p>
        <Link href={`/workspaces/${workspaceId}/pricing/scenarios`}>
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Scenarios
          </Button>
        </Link>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-700">Active</Badge>;
      case "approved":
        return <Badge className="bg-blue-100 text-blue-700">Approved</Badge>;
      case "draft":
        return <Badge variant="outline" className="text-slate-500">Draft</Badge>;
      case "archived":
        return <Badge variant="outline" className="text-slate-400">Archived</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "baseline":
        return <Badge className="bg-slate-100 text-slate-700">Baseline</Badge>;
      case "optimistic":
        return <Badge className="bg-green-100 text-green-700">Optimistic</Badge>;
      case "pessimistic":
        return <Badge className="bg-red-100 text-red-700">Pessimistic</Badge>;
      case "custom":
        return <Badge className="bg-purple-100 text-purple-700">Custom</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  // Mock projection data
  const projectionData = [
    { month: "Jan", revenue: 45, margin: 28 },
    { month: "Feb", revenue: 47, margin: 28.5 },
    { month: "Mar", revenue: 49, margin: 29 },
    { month: "Apr", revenue: 51, margin: 29.5 },
    { month: "May", revenue: 53, margin: 30 },
    { month: "Jun", revenue: 55, margin: 30.5 },
  ];

  // Mock category impact
  const categoryImpact = [
    { category: "Soft Drinks", impact: 12.5 },
    { category: "Juices", impact: 8.2 },
    { category: "Water", impact: 5.1 },
    { category: "Energy Drinks", impact: 15.8 },
    { category: "Alcoholic", impact: 10.2 },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={`/workspaces/${workspaceId}/pricing/scenarios`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {scenario.name}
              </h1>
              {getStatusBadge(scenario.status)}
              {getTypeBadge(scenario.type)}
            </div>
            <p className="text-slate-500 mt-1">
              Created: {(() => { const d = new Date(scenario.createdAt); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`; })()} |
              Modified: {(() => { const d = new Date(scenario.modifiedAt); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`; })()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Copy className="mr-2 h-4 w-4" />
            Clone
          </Button>
          <Button variant="outline">
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
          {scenario.status === "draft" && (
            <Button>
              <Send className="mr-2 h-4 w-4" />
              Submit for Approval
            </Button>
          )}
          {scenario.status === "approved" && (
            <Button>
              <Play className="mr-2 h-4 w-4" />
              Activate
            </Button>
          )}
        </div>
      </div>

      {/* Description */}
      {scenario.description && (
        <Card>
          <CardContent className="p-4">
            <p className="text-slate-600 dark:text-slate-400">{scenario.description}</p>
          </CardContent>
        </Card>
      )}

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">
                  +{(scenario.projectedMetrics.revenueImpact / 1000000000).toFixed(1)}B
                </p>
                <p className="text-sm text-slate-500">Revenue Impact (USD)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  scenario.projectedMetrics.marginImpact >= 0
                    ? "bg-green-100 dark:bg-green-900/30"
                    : "bg-red-100 dark:bg-red-900/30"
                }`}
              >
                <Percent
                  className={`h-5 w-5 ${
                    scenario.projectedMetrics.marginImpact >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                />
              </div>
              <div>
                <p
                  className={`text-2xl font-bold ${
                    scenario.projectedMetrics.marginImpact >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {scenario.projectedMetrics.marginImpact >= 0 ? "+" : ""}
                  {scenario.projectedMetrics.marginImpact}%
                </p>
                <p className="text-sm text-slate-500">Margin Impact</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  scenario.projectedMetrics.volumeImpact >= 0
                    ? "bg-blue-100 dark:bg-blue-900/30"
                    : "bg-amber-100 dark:bg-amber-900/30"
                }`}
              >
                {scenario.projectedMetrics.volumeImpact >= 0 ? (
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-amber-600" />
                )}
              </div>
              <div>
                <p
                  className={`text-2xl font-bold ${
                    scenario.projectedMetrics.volumeImpact >= 0
                      ? "text-blue-600"
                      : "text-amber-600"
                  }`}
                >
                  {scenario.projectedMetrics.volumeImpact >= 0 ? "+" : ""}
                  {scenario.projectedMetrics.volumeImpact}%
                </p>
                <p className="text-sm text-slate-500">Volume Impact</p>
              </div>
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
                <p className="text-2xl font-bold text-purple-600">
                  {scenario.projectedMetrics.confidence}%
                </p>
                <p className="text-sm text-slate-500">Confidence</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Assumptions */}
      <Card>
        <CardHeader>
          <CardTitle>Scenario Assumptions</CardTitle>
          <CardDescription>Key assumptions driving this scenario</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-3 rounded-lg border dark:border-slate-700">
              <p className="text-sm text-slate-500">Price Elasticity</p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">
                {scenario.assumptions.priceElasticity}
              </p>
            </div>
            <div className="p-3 rounded-lg border dark:border-slate-700">
              <p className="text-sm text-slate-500">Market Growth</p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">
                {scenario.assumptions.marketGrowth}%
              </p>
            </div>
            <div className="p-3 rounded-lg border dark:border-slate-700">
              <p className="text-sm text-slate-500">Cost Change</p>
              <p
                className={`text-lg font-semibold ${
                  scenario.assumptions.costChange >= 0 ? "text-red-600" : "text-green-600"
                }`}
              >
                {scenario.assumptions.costChange >= 0 ? "+" : ""}
                {scenario.assumptions.costChange}%
              </p>
            </div>
            <div className="p-3 rounded-lg border dark:border-slate-700">
              <p className="text-sm text-slate-500">Competitor Response</p>
              <Badge variant="outline" className="mt-1">
                {scenario.assumptions.competitorResponse}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue & Margin Projection */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue & Margin Projection</CardTitle>
            <CardDescription>6-month forecast under this scenario</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={projectionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.3}
                    name="Revenue (B USD)"
                  />
                  <Area
                    yAxisId="right"
                    type="monotone"
                    dataKey="margin"
                    stroke="#22c55e"
                    fill="#22c55e"
                    fillOpacity={0.3}
                    name="Margin %"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Category Impact */}
        <Card>
          <CardHeader>
            <CardTitle>Impact by Category</CardTitle>
            <CardDescription>Projected revenue impact by product category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryImpact} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" tickFormatter={(v) => `${v}%`} />
                  <YAxis dataKey="category" type="category" width={100} />
                  <Tooltip formatter={(value: number) => [`${value}%`, "Impact"]} />
                  <Bar dataKey="impact" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Price Changes Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Price Changes Summary</CardTitle>
          <CardDescription>Overview of proposed price changes in this scenario</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <TrendingUp className="h-6 w-6 text-green-600 mb-2" />
              <p className="text-2xl font-bold text-green-600">{scenario.priceChanges.increases}</p>
              <p className="text-sm text-slate-600">Price Increases</p>
              <p className="text-xs text-slate-500 mt-1">
                Avg: +{(scenario.priceChanges.avgIncreasePercent || 8.5).toFixed(1)}%
              </p>
            </div>
            <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <TrendingDown className="h-6 w-6 text-red-600 mb-2" />
              <p className="text-2xl font-bold text-red-600">{scenario.priceChanges.decreases}</p>
              <p className="text-sm text-slate-600">Price Decreases</p>
              <p className="text-xs text-slate-500 mt-1">
                Avg: -{(scenario.priceChanges.avgDecreasePercent || 5.2).toFixed(1)}%
              </p>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <BarChart3 className="h-6 w-6 text-slate-600 mb-2" />
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {scenario.priceChanges.unchanged}
              </p>
              <p className="text-sm text-slate-600">Unchanged</p>
              <p className="text-xs text-slate-500 mt-1">No price adjustment</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Link href={`/workspaces/${workspaceId}/pricing/scenarios/${scenarioId}/analysis`}>
              <Button variant="outline">
                <BarChart3 className="mr-2 h-4 w-4" />
                Detailed Analysis
              </Button>
            </Link>
            <Link href={`/workspaces/${workspaceId}/pricing/scenarios/${scenarioId}/compare`}>
              <Button variant="outline">
                <GitBranch className="mr-2 h-4 w-4" />
                Compare Scenarios
              </Button>
            </Link>
            <Button variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule Review
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
