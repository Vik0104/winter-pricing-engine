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
  GitBranch,
  Plus,
  ArrowRight,
  Layers,
  TrendingUp,
  Workflow,
  Send,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  FileText,
  Target,
} from "lucide-react";

import { scenarios, workflowApprovals, publications, scenarioKPIs } from "@/features/pricing/data/scenarios-mock-data";

export default function ScenariosOverviewPage() {
  const workspaceId = useWorkspaceId();

  const getScenarioTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      baseline: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      optimistic: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      pessimistic: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      custom: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    };
    return <Badge className={colors[type]}>{type}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "draft":
        return <Badge variant="outline" className="text-slate-500">Draft</Badge>;
      case "analysis":
        return <Badge className="bg-blue-100 text-blue-700">Analysis</Badge>;
      case "review":
        return <Badge className="bg-amber-100 text-amber-700">In Review</Badge>;
      case "approved":
        return <Badge className="bg-green-100 text-green-700">Approved</Badge>;
      case "archived":
        return <Badge variant="outline" className="text-slate-400">Archived</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const quickNavItems = [
    {
      title: "Forecasted Impact",
      description: "View projected impact analysis",
      icon: TrendingUp,
      href: `/workspaces/${workspaceId}/pricing/scenarios/forecast`,
      color: "bg-blue-500",
    },
    {
      title: "Workflow Queue",
      description: `${scenarioKPIs.pendingWorkflows} pending approvals`,
      icon: Workflow,
      href: `/workspaces/${workspaceId}/pricing/scenarios/workflow`,
      color: "bg-amber-500",
      badge: scenarioKPIs.pendingWorkflows,
    },
    {
      title: "Promo Planning",
      description: "Plan and assess promotions",
      icon: Calendar,
      href: `/workspaces/${workspaceId}/pricing/scenarios/promo-planning`,
      color: "bg-purple-500",
    },
    {
      title: "Publication",
      description: `${scenarioKPIs.pendingPublications} pending`,
      icon: Send,
      href: `/workspaces/${workspaceId}/pricing/scenarios/publish`,
      color: "bg-green-500",
    },
  ];

  const formatCurrency = (value: number) => {
    if (value >= 1000000000) {
      return `${(value / 1000000000).toFixed(1)}B`;
    }
    return `${(value / 1000000).toFixed(0)}M`;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Scenario Management</h1>
          <p className="mt-1 text-slate-500">
            Plan, analyze, and execute pricing scenarios with workflow approval
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Scenario
        </Button>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Active Scenarios"
          value={scenarioKPIs.activeScenarios.toString()}
          icon={GitBranch}
          trend="stable"
        />
        <KPICard
          title="In Review"
          value={scenarioKPIs.scenariosInReview.toString()}
          icon={FileText}
          trend="stable"
        />
        <KPICard
          title="Pending Workflows"
          value={scenarioKPIs.pendingWorkflows.toString()}
          change={-2}
          changeLabel="vs last week"
          icon={Workflow}
          trend="down"
          trendPositive={true}
        />
        <KPICard
          title="Avg Approval Time"
          value={scenarioKPIs.avgApprovalTime.toFixed(1)}
          unit="days"
          change={-0.5}
          icon={Clock}
          trend="down"
          trendPositive={true}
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
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                      {item.badge && (
                        <Badge variant="destructive" className="text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5">{item.description}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Scenarios Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">All Scenarios</h2>
          <Link href={`/workspaces/${workspaceId}/pricing/scenarios/create`}>
            <Button variant="outline" size="sm">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
          {scenarios.map((scenario) => (
            <Link
              key={scenario.id}
              href={`/workspaces/${workspaceId}/pricing/scenarios/${scenario.id}`}
            >
              <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    {getScenarioTypeBadge(scenario.type)}
                    {getStatusBadge(scenario.status)}
                  </div>
                  <CardTitle className="text-base mt-2">{scenario.name}</CardTitle>
                  <CardDescription className="line-clamp-2">{scenario.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-slate-500">Revenue Impact</p>
                        <p className={`font-semibold ${scenario.projectedMetrics.revenueChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {scenario.projectedMetrics.revenueChange >= 0 ? "+" : ""}
                          {formatCurrency(scenario.projectedMetrics.revenueChange)} USD
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-500">Volume Impact</p>
                        <p className={`font-semibold ${scenario.projectedMetrics.volumeChangePercent >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {scenario.projectedMetrics.volumeChangePercent >= 0 ? "+" : ""}
                          {scenario.projectedMetrics.volumeChangePercent.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-slate-500">Margin Change</p>
                        <p className={`font-semibold ${scenario.projectedMetrics.marginChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {scenario.projectedMetrics.marginChange >= 0 ? "+" : ""}
                          {scenario.projectedMetrics.marginChange.toFixed(1)}%
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-500">Market Share</p>
                        <p className={`font-semibold ${scenario.projectedMetrics.marketShareImpact >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {scenario.projectedMetrics.marketShareImpact >= 0 ? "+" : ""}
                          {scenario.projectedMetrics.marketShareImpact.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t dark:border-slate-700">
                      <span>{scenario.priceChanges.length} price changes</span>
                      <span>{scenario.assumptions.length} assumptions</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Workflows */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Workflows</CardTitle>
              <CardDescription>Pricing workflows pending approval</CardDescription>
            </div>
            <Link href={`/workspaces/${workspaceId}/pricing/scenarios/workflow`}>
              <Button variant="outline" size="sm">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {workflowApprovals.slice(0, 3).map((workflow) => {
              const completedStages = workflow.stages.filter(
                (s) => s.status === "approved" || s.status === "skipped"
              ).length;
              const totalStages = workflow.stages.length;
              const progress = (completedStages / totalStages) * 100;

              return (
                <Link
                  key={workflow.id}
                  href={`/workspaces/${workspaceId}/pricing/scenarios/workflow/${workflow.id}`}
                >
                  <div className="p-4 rounded-lg border dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-slate-900 dark:text-white">
                            {workflow.title}
                          </h3>
                          <Badge
                            variant={workflow.priority === "high" ? "destructive" : "outline"}
                            className={workflow.priority === "medium" ? "text-amber-600 border-amber-300" : ""}
                          >
                            {workflow.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-500 mt-1">{workflow.description}</p>
                      </div>
                      {workflow.flaggedItems > 0 && (
                        <Badge variant="outline" className="text-orange-600 border-orange-300">
                          <AlertTriangle className="mr-1 h-3 w-3" />
                          {workflow.flaggedItems} flagged
                        </Badge>
                      )}
                    </div>
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-slate-500">
                          Stage: <span className="font-medium text-slate-700 dark:text-slate-300">{workflow.currentStage.replace(/_/g, " ")}</span>
                        </span>
                        <span className="text-slate-500">
                          {completedStages}/{totalStages} completed
                        </span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                    <div className="flex items-center justify-between mt-3 text-sm text-slate-500">
                      <span>{workflow.totalPriceChanges} price changes</span>
                      <span>Impact: {formatCurrency(workflow.estimatedRevenueImpact)} USD</span>
                      <span>Due: {(() => { const d = new Date(workflow.dueDate || ""); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`; })()}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Publication Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Publications</CardTitle>
              <CardDescription>Price publication status and history</CardDescription>
            </div>
            <Link href={`/workspaces/${workspaceId}/pricing/scenarios/publish`}>
              <Button variant="outline" size="sm">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {publications.slice(0, 3).map((pub) => (
              <div
                key={pub.id}
                className="p-4 rounded-lg border dark:border-slate-700"
              >
                <div className="flex items-center justify-between mb-2">
                  <Badge
                    className={
                      pub.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : pub.status === "pending"
                        ? "bg-amber-100 text-amber-700"
                        : pub.status === "processing"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-red-100 text-red-700"
                    }
                  >
                    {pub.status}
                  </Badge>
                  <Badge variant="outline">{pub.format.toUpperCase()}</Badge>
                </div>
                <p className="font-medium text-slate-900 dark:text-white text-sm">
                  {pub.destination}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {pub.type === "scheduled"
                    ? `Scheduled: ${(() => { const d = new Date(pub.scheduledAt || ""); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`; })()}`
                    : `Published: ${(() => { const d = new Date(pub.publishedAt || ""); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`; })()}`}
                </p>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-500">Records</span>
                    <span>{pub.processedRecords}/{pub.priceRecords}</span>
                  </div>
                  <Progress
                    value={(pub.processedRecords / pub.priceRecords) * 100}
                    className="h-1"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
