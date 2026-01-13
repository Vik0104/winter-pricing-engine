"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import {
  CheckSquare,
  Clock,
  User,
  Filter,
  Plus,
  AlertTriangle,
  TrendingUp,
  ExternalLink,
  Calendar,
} from "lucide-react";

import { pricingActions } from "@/features/pricing/data/mock-data";

const priorityConfig = {
  high: { label: "High", color: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300" },
  medium: { label: "Medium", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300" },
  low: { label: "Low", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300" },
};

const statusConfig = {
  pending: { label: "Pending", color: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
  in_progress: { label: "In Progress", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300" },
  completed: { label: "Completed", color: "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300" },
  cancelled: { label: "Cancelled", color: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
};

export default function ActionsPage() {
  const workspaceId = useWorkspaceId();
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all");

  // Filter actions
  const filteredActions = pricingActions.filter((action) => {
    if (priorityFilter !== "all" && action.priority !== priorityFilter) return false;
    if (statusFilter !== "all" && action.status !== statusFilter) return false;
    if (assigneeFilter !== "all" && action.assigneeId !== assigneeFilter) return false;
    return true;
  });

  // Calculate metrics
  const pendingActions = pricingActions.filter((a) => a.status === "pending").length;
  const inProgressActions = pricingActions.filter((a) => a.status === "in_progress").length;
  const completedActions = pricingActions.filter((a) => a.status === "completed").length;
  const totalActions = pricingActions.length;
  const completionRate = totalActions > 0 ? (completedActions / totalActions) * 100 : 0;

  const totalExpectedImpact = pricingActions
    .filter((a) => a.status !== "cancelled")
    .reduce((sum, a) => sum + (a.expectedImpact || 0), 0);
  const totalActualImpact = pricingActions
    .filter((a) => a.status === "completed")
    .reduce((sum, a) => sum + (a.actualImpact || 0), 0);

  // Get unique assignees
  const assignees = [...new Set(pricingActions.filter((a) => a.assigneeId).map((a) => ({
    id: a.assigneeId!,
    name: a.assigneeName!,
  })))];

  const formatDate = (dateString?: string) => {
    if (!dateString) return "No due date";
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return `Overdue by ${Math.abs(diffDays)} days`;
    if (diffDays === 0) return "Due today";
    if (diffDays === 1) return "Due tomorrow";
    return `Due in ${diffDays} days`;
  };

  const isOverdue = (dateString?: string) => {
    if (!dateString) return false;
    return new Date(dateString) < new Date();
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Action Tracker
          </h1>
          <p className="mt-1 text-slate-500">
            Track and manage actions to resolve pricing alerts
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Action
        </Button>
      </div>

      {/* Action KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <KPICard
          title="Total Actions"
          value={totalActions.toString()}
          icon={CheckSquare}
        />
        <KPICard
          title="Pending"
          value={pendingActions.toString()}
          icon={Clock}
        />
        <KPICard
          title="In Progress"
          value={inProgressActions.toString()}
          icon={TrendingUp}
        />
        <KPICard
          title="Completed"
          value={completedActions.toString()}
          icon={CheckSquare}
        />
        <KPICard
          title="Expected Impact"
          value={totalExpectedImpact.toLocaleString()}
          unit="USD M"
          icon={TrendingUp}
        />
      </div>

      {/* Progress Card */}
      <Card>
        <CardContent className="py-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Overall Completion
            </span>
            <span className="text-sm font-medium text-slate-900 dark:text-white">
              {completionRate.toFixed(0)}%
            </span>
          </div>
          <Progress value={completionRate} className="h-2" />
          <div className="flex justify-between mt-2 text-xs text-slate-500">
            <span>{completedActions} completed</span>
            <span>{pendingActions + inProgressActions} remaining</span>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-4 py-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Filters:</span>
          </div>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Assignee" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Assignees</SelectItem>
              {assignees.map((assignee) => (
                <SelectItem key={assignee.id} value={assignee.id}>
                  {assignee.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {(priorityFilter !== "all" || statusFilter !== "all" || assigneeFilter !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setPriorityFilter("all");
                setStatusFilter("all");
                setAssigneeFilter("all");
              }}
            >
              Clear filters
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Actions List */}
      <div className="space-y-4">
        {filteredActions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <CheckSquare className="h-12 w-12 mx-auto text-slate-400 mb-4" />
              <p className="text-slate-500">No actions match your filters</p>
            </CardContent>
          </Card>
        ) : (
          filteredActions.map((action) => {
            const priority = priorityConfig[action.priority];
            const status = statusConfig[action.status];
            const overdue = isOverdue(action.dueDate) && action.status !== "completed" && action.status !== "cancelled";

            return (
              <Card
                key={action.id}
                className={`hover:shadow-md transition-shadow ${overdue ? "border-red-200 dark:border-red-800" : ""}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {action.title}
                        </h3>
                        <Badge className={priority.color}>{priority.label}</Badge>
                        <Badge className={status.color}>{status.label}</Badge>
                        {overdue && (
                          <Badge variant="destructive">
                            <AlertTriangle className="mr-1 h-3 w-3" />
                            Overdue
                          </Badge>
                        )}
                      </div>

                      {action.description && (
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                          {action.description}
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                        {action.assigneeName && (
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {action.assigneeName}
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span className={overdue ? "text-red-600 font-medium" : ""}>
                            {formatDate(action.dueDate)}
                          </span>
                        </div>
                        {action.expectedImpact && (
                          <div className="flex items-center gap-1">
                            <TrendingUp className="h-4 w-4" />
                            Expected: {action.expectedImpact.toLocaleString()} USD M
                          </div>
                        )}
                        {action.alertId && (
                          <Link
                            href={`/workspaces/${workspaceId}/pricing/alerts/${action.alertId}`}
                            className="flex items-center gap-1 text-blue-600 hover:underline"
                          >
                            <AlertTriangle className="h-4 w-4" />
                            View Alert
                          </Link>
                        )}
                      </div>

                      {action.notes && (
                        <div className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            <span className="font-medium">Notes:</span> {action.notes}
                          </p>
                        </div>
                      )}
                    </div>

                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/workspaces/${workspaceId}/pricing/actions/${action.id}`}>
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Summary by Assignee */}
      <Card>
        <CardHeader>
          <CardTitle>Actions by Assignee</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {assignees.map((assignee) => {
              const assigneeActions = pricingActions.filter((a) => a.assigneeId === assignee.id);
              const completed = assigneeActions.filter((a) => a.status === "completed").length;
              const inProgress = assigneeActions.filter((a) => a.status === "in_progress").length;
              const pending = assigneeActions.filter((a) => a.status === "pending").length;
              const overdue = assigneeActions.filter(
                (a) => isOverdue(a.dueDate) && a.status !== "completed" && a.status !== "cancelled"
              ).length;

              return (
                <div
                  key={assignee.id}
                  className="rounded-lg border p-4 dark:border-slate-700"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900/30">
                      <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">
                        {assignee.name}
                      </h4>
                      <p className="text-xs text-slate-500">{assigneeActions.length} actions</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div>
                      <p className="text-lg font-semibold text-slate-900 dark:text-white">{pending}</p>
                      <p className="text-xs text-slate-500">Pending</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-blue-600">{inProgress}</p>
                      <p className="text-xs text-slate-500">Active</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-green-600">{completed}</p>
                      <p className="text-xs text-slate-500">Done</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-red-600">{overdue}</p>
                      <p className="text-xs text-slate-500">Overdue</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
