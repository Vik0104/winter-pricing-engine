"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import {
  Database,
  Layers,
  Sliders,
  Lightbulb,
  Eye,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  Clock,
  TrendingUp,
  DollarSign,
  Activity,
} from "lucide-react";

import {
  dataSources,
  priceSegments,
  pricingRules,
  priceRecommendations,
  engineKPIs,
} from "@/features/pricing/data/engine-mock-data";

export default function EngineOverviewPage() {
  const workspaceId = useWorkspaceId();

  const pendingRecs = priceRecommendations.filter((r) => r.status === "pending");
  const activeDataSources = dataSources.filter((d) => d.status === "active");
  const syncingDataSources = dataSources.filter((d) => d.status === "syncing");
  const errorDataSources = dataSources.filter((d) => d.status === "error");

  const quickNavItems = [
    {
      title: "Data Sources",
      description: `${activeDataSources.length} active, ${syncingDataSources.length} syncing`,
      icon: Database,
      href: `/workspaces/${workspaceId}/pricing/engine/data-sources`,
      color: "bg-blue-500",
    },
    {
      title: "Price Segments",
      description: `${priceSegments.length} active segments`,
      icon: Layers,
      href: `/workspaces/${workspaceId}/pricing/engine/segments`,
      color: "bg-purple-500",
    },
    {
      title: "Pricing Rules",
      description: `${pricingRules.filter((r) => r.status === "active").length} active rules`,
      icon: Sliders,
      href: `/workspaces/${workspaceId}/pricing/engine/rules`,
      color: "bg-green-500",
    },
    {
      title: "Recommendations",
      description: `${pendingRecs.length} pending review`,
      icon: Lightbulb,
      href: `/workspaces/${workspaceId}/pricing/engine/recommendations`,
      color: "bg-amber-500",
    },
  ];

  const getConfidenceBadge = (confidence: string) => {
    switch (confidence) {
      case "high":
        return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">High</Badge>;
      case "medium":
        return <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">Medium</Badge>;
      case "low":
        return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Low</Badge>;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="text-amber-600 border-amber-300">Pending</Badge>;
      case "approved":
        return <Badge className="bg-green-100 text-green-700">Approved</Badge>;
      case "rejected":
        return <Badge className="bg-red-100 text-red-700">Rejected</Badge>;
      case "published":
        return <Badge className="bg-blue-100 text-blue-700">Published</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Price Setting Engine
          </h1>
          <p className="mt-1 text-slate-500">
            AI-powered pricing recommendations with transparent rule-based logic
          </p>
        </div>
        <Badge variant="outline" className="text-sm">
          Last updated: Today
        </Badge>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Active Segments"
          value={engineKPIs.activeSegments.toString()}
          icon={Layers}
          trend="stable"
        />
        <KPICard
          title="Pending Recommendations"
          value={engineKPIs.pendingRecommendations.toString()}
          change={-3}
          changeLabel="vs last week"
          icon={Lightbulb}
          trend="down"
          trendPositive={true}
        />
        <KPICard
          title="Avg Confidence"
          value={engineKPIs.avgConfidence.toString()}
          unit="%"
          change={5}
          icon={Activity}
          trend="up"
          trendPositive={true}
        />
        <KPICard
          title="Active Rules"
          value={engineKPIs.activeRules.toString()}
          icon={Sliders}
          trend="stable"
        />
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickNavItems.map((item) => (
          <Link key={item.title} href={item.href}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.color}`}>
                    <item.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">{item.description}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Recommendations */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Recommendations</CardTitle>
              <CardDescription>Price recommendations awaiting review</CardDescription>
            </div>
            <Link href={`/workspaces/${workspaceId}/pricing/engine/recommendations`}>
              <Button variant="outline" size="sm">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingRecs.slice(0, 5).map((rec) => (
                <div
                  key={rec.id}
                  className="flex items-center justify-between rounded-lg border p-3 dark:border-slate-700"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-slate-900 dark:text-white text-sm">
                        {rec.productName}
                      </p>
                      {getConfidenceBadge(rec.confidence)}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {rec.sku} | {rec.channel} | {rec.region}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold text-sm ${rec.priceChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {rec.priceChange >= 0 ? "+" : ""}{rec.priceChangePercent.toFixed(1)}%
                    </p>
                    <p className="text-xs text-slate-500">
                      {rec.currentPrice.toLocaleString()} → {rec.recommendedPrice.toLocaleString()} USD
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Segment Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Segment Performance</CardTitle>
            <CardDescription>Revenue share and margin contribution by segment</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {priceSegments.slice(0, 5).map((segment) => (
                <div key={segment.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">
                        {segment.name}
                      </span>
                      <Badge
                        variant="outline"
                        className={
                          segment.competitivePosition === "leader"
                            ? "text-green-600 border-green-300"
                            : segment.competitivePosition === "parity"
                            ? "text-amber-600 border-amber-300"
                            : "text-red-600 border-red-300"
                        }
                      >
                        {segment.competitivePosition}
                      </Badge>
                    </div>
                    <span className="text-sm text-slate-500">{segment.revenueShare}% revenue</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={segment.marginContribution * 3} className="flex-1 h-2" />
                    <span className="text-xs text-slate-500 w-16 text-right">
                      {segment.marginContribution}% margin
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Source Health */}
      <Card>
        <CardHeader>
          <CardTitle>Data Source Health</CardTitle>
          <CardDescription>Status of connected data sources powering the pricing engine</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-green-600">{activeDataSources.length}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Active</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
              <Clock className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-blue-600">{syncingDataSources.length}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Syncing</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-red-50 dark:bg-red-900/20">
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <div>
                <p className="text-2xl font-bold text-red-600">{errorDataSources.length}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Errors</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
              <Database className="h-8 w-8 text-slate-600" />
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{dataSources.length}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Total Sources</p>
              </div>
            </div>
          </div>

          {/* Recent Data Sources */}
          <div className="mt-4 space-y-2">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Recently Updated</p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {dataSources.slice(0, 6).map((source) => (
                <div
                  key={source.id}
                  className="flex items-center gap-2 p-2 rounded border dark:border-slate-700"
                >
                  <div
                    className={`h-2 w-2 rounded-full ${
                      source.status === "active"
                        ? "bg-green-500"
                        : source.status === "syncing"
                        ? "bg-blue-500 animate-pulse"
                        : "bg-red-500"
                    }`}
                  />
                  <span className="text-sm text-slate-700 dark:text-slate-300 truncate flex-1">
                    {source.name}
                  </span>
                  <span className="text-xs text-slate-500">
                    {source.recordCount.toLocaleString()} records
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projected Impact Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Projected Impact</CardTitle>
          <CardDescription>Expected impact from pending and approved recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
              <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-600">
                +{(engineKPIs.projectedRevenueImpact / 1000000000).toFixed(1)}B
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Revenue Impact (USD)</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
              <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-blue-600">+3.2%</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Avg Margin Improvement</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20">
              <Activity className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-purple-600">
                {engineKPIs.totalRecommendations}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Total Recommendations</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
