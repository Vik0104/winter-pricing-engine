"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import {
  Workflow,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowRight,
  User,
  Calendar,
  Filter,
  FileText,
  Send,
} from "lucide-react";

import { workflowApprovals } from "@/features/pricing/data/scenarios-mock-data";

export default function WorkflowQueuePage() {
  const workspaceId = useWorkspaceId();
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [stageFilter, setStageFilter] = useState("all");

  const stages = [...new Set(workflowApprovals.map((w) => w.currentStage))];

  const filteredWorkflows = workflowApprovals.filter((workflow) => {
    const matchesPriority = priorityFilter === "all" || workflow.priority === priorityFilter;
    const matchesStage = stageFilter === "all" || workflow.currentStage === stageFilter;
    return matchesPriority && matchesStage;
  });

  const pendingCount = workflowApprovals.length;
  const highPriorityCount = workflowApprovals.filter((w) => w.priority === "high").length;
  const flaggedCount = workflowApprovals.filter((w) => w.flaggedItems > 0).length;

  const getStageIcon = (stage: string, status: string) => {
    if (status === "approved" || status === "skipped") {
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    }
    if (status === "rejected") {
      return <XCircle className="h-4 w-4 text-red-500" />;
    }
    if (status === "in_review") {
      return <Clock className="h-4 w-4 text-blue-500 animate-pulse" />;
    }
    return <div className="h-4 w-4 rounded-full border-2 border-slate-300" />;
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High</Badge>;
      case "medium":
        return <Badge className="bg-amber-100 text-amber-700">Medium</Badge>;
      case "low":
        return <Badge variant="outline" className="text-slate-500">Low</Badge>;
      default:
        return null;
    }
  };

  const formatCurrency = (value: number) => {
    if (value >= 1000000000) {
      return `${(value / 1000000000).toFixed(1)}B`;
    }
    return `${(value / 1000000).toFixed(0)}M`;
  };

  const getDaysRemaining = (dueDate?: string) => {
    if (!dueDate) return null;
    const due = new Date(dueDate);
    const now = new Date();
    const diff = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Workflow Queue</h1>
          <p className="mt-1 text-slate-500">
            Manage and approve pricing workflow requests
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <Workflow className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">{pendingCount}</p>
                <p className="text-sm text-slate-500">Total Workflows</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/30">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">{highPriorityCount}</p>
                <p className="text-sm text-slate-500">High Priority</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                <FileText className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">{flaggedCount}</p>
                <p className="text-sm text-slate-500">With Flags</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">12</p>
                <p className="text-sm text-slate-500">Completed This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 flex-1">
              <Filter className="h-4 w-4 text-slate-400" />
              <span className="text-sm text-slate-500">Filter by:</span>
            </div>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={stageFilter} onValueChange={setStageFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Current Stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                {stages.map((stage) => (
                  <SelectItem key={stage} value={stage}>
                    {stage.replace(/_/g, " ")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              My Approvals
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Workflows List */}
      <div className="space-y-4">
        {filteredWorkflows.map((workflow) => {
          const completedStages = workflow.stages.filter(
            (s) => s.status === "approved" || s.status === "skipped"
          ).length;
          const totalStages = workflow.stages.length;
          const progress = (completedStages / totalStages) * 100;
          const daysRemaining = getDaysRemaining(workflow.dueDate);

          return (
            <Link
              key={workflow.id}
              href={`/workspaces/${workspaceId}/pricing/scenarios/workflow/${workflow.id}`}
            >
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-lg text-slate-900 dark:text-white">
                          {workflow.title}
                        </h3>
                        {getPriorityBadge(workflow.priority)}
                        {workflow.flaggedItems > 0 && (
                          <Badge variant="outline" className="text-orange-600 border-orange-300">
                            <AlertTriangle className="mr-1 h-3 w-3" />
                            {workflow.flaggedItems} flagged
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-500 mt-1">{workflow.description}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-slate-400" />
                  </div>

                  {/* Stage Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      {workflow.stages.map((stage, idx) => (
                        <div key={stage.id} className="flex items-center">
                          <div className="flex flex-col items-center">
                            {getStageIcon(stage.type, stage.status)}
                            <span className="text-xs text-slate-500 mt-1 text-center max-w-[80px]">
                              {stage.name.replace("Pricing ", "").replace(" Approval", "")}
                            </span>
                          </div>
                          {idx < workflow.stages.length - 1 && (
                            <div
                              className={`h-0.5 w-12 mx-2 ${
                                stage.status === "approved" || stage.status === "skipped"
                                  ? "bg-green-500"
                                  : "bg-slate-200 dark:bg-slate-700"
                              }`}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                    <div>
                      <p className="text-xs text-slate-500">Price Changes</p>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {workflow.totalPriceChanges}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Products</p>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {workflow.affectedProducts}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Revenue Impact</p>
                      <p className="font-semibold text-green-600">
                        +{formatCurrency(workflow.estimatedRevenueImpact)} USD
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Margin Impact</p>
                      <p className="font-semibold text-green-600">
                        +{workflow.estimatedMarginImpact}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Due Date</p>
                      <div className="flex items-center gap-1">
                        {daysRemaining !== null && (
                          <span
                            className={`font-semibold ${
                              daysRemaining <= 1
                                ? "text-red-600"
                                : daysRemaining <= 3
                                ? "text-amber-600"
                                : "text-slate-900 dark:text-white"
                            }`}
                          >
                            {daysRemaining <= 0 ? "Overdue" : `${daysRemaining}d left`}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t dark:border-slate-700">
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>Submitted by {workflow.submittedBy}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{(() => { const d = new Date(workflow.submittedAt); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`; })()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">
                        {workflow.affectedChannels.join(", ")}
                      </Badge>
                      <Badge variant="outline">
                        {workflow.affectedRegions.join(", ")}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredWorkflows.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Workflow className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">No workflows found</h3>
            <p className="text-slate-500">
              No workflows match your current filters. Try adjusting your filter criteria.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
