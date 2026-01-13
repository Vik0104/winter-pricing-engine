"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import {
  ArrowLeft,
  AlertTriangle,
  Clock,
  User,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  MessageSquare,
  Plus,
  ExternalLink,
} from "lucide-react";

import { pricingAlerts, pricingActions } from "@/features/pricing/data/mock-data";
import type { AlertStatus } from "@/features/pricing/types";

const severityConfig = {
  critical: {
    bg: "bg-red-50 dark:bg-red-900/20",
    border: "border-red-200 dark:border-red-800",
    badge: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300",
  },
  warning: {
    bg: "bg-amber-50 dark:bg-amber-900/20",
    border: "border-amber-200 dark:border-amber-800",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
  },
  info: {
    bg: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-200 dark:border-blue-800",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
  },
};

const statusConfig = {
  open: { label: "Open", color: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300" },
  acknowledged: { label: "Acknowledged", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300" },
  in_progress: { label: "In Progress", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300" },
  resolved: { label: "Resolved", color: "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300" },
  dismissed: { label: "Dismissed", color: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
};

export default function AlertDetailPage() {
  const params = useParams();
  const router = useRouter();
  const workspaceId = useWorkspaceId();
  const alertId = params.alertId as string;

  const [status, setStatus] = useState<AlertStatus>("open");
  const [resolution, setResolution] = useState("");
  const [assignee, setAssignee] = useState("");

  // Find the alert
  const alert = pricingAlerts.find((a) => a.id === alertId);

  // Related actions
  const relatedActions = pricingActions.filter((a) => a.alertId === alertId);

  if (!alert) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <AlertTriangle className="h-12 w-12 text-slate-400 mb-4" />
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Alert not found</h2>
        <p className="text-slate-500 mt-2">The alert you're looking for doesn't exist.</p>
        <Button asChild className="mt-4">
          <Link href={`/workspaces/${workspaceId}/pricing/alerts`}>Back to Alerts</Link>
        </Button>
      </div>
    );
  }

  const config = severityConfig[alert.severity];
  const statusInfo = statusConfig[alert.status];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    // Use fixed format to avoid hydration mismatch
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()} ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  const handleStatusChange = (newStatus: AlertStatus) => {
    setStatus(newStatus);
    // In a real app, this would call an API
  };

  const handleResolve = () => {
    // In a real app, this would call an API
    console.log("Resolving alert with:", { status, resolution, assignee });
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" size="sm" asChild>
        <Link href={`/workspaces/${workspaceId}/pricing/alerts`}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Alerts
        </Link>
      </Button>

      {/* Alert Header */}
      <div className={`rounded-xl border p-6 ${config.bg} ${config.border}`}>
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {alert.title}
              </h1>
              <Badge className={config.badge}>{alert.severity}</Badge>
              <Badge className={statusInfo.color}>{statusInfo.label}</Badge>
            </div>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              {alert.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                Created: {formatDate(alert.createdAt)}
              </div>
              {alert.assigneeName && (
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  Assigned to: {alert.assigneeName}
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col gap-2">
            {alert.status === "open" && (
              <Button onClick={() => handleStatusChange("acknowledged")}>
                Acknowledge
              </Button>
            )}
            {(alert.status === "open" || alert.status === "acknowledged") && (
              <Button variant="outline" onClick={() => handleStatusChange("in_progress")}>
                Start Working
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Alert Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
                  <p className="text-sm text-slate-500">Current Value</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">
                      {alert.currentValue}
                    </span>
                    {alert.trend === "up" ? (
                      <TrendingUp className="h-5 w-5 text-red-500" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-green-500" />
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{alert.metric}</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
                  <p className="text-sm text-slate-500">Threshold</p>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">
                    {alert.threshold}
                  </span>
                  <p className="text-xs text-slate-500 mt-1">Alert triggers when exceeded</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
                  <p className="text-sm text-slate-500">Estimated Impact</p>
                  <span className="text-2xl font-bold text-red-600">
                    {alert.impact?.toLocaleString()} {alert.impactUnit}
                  </span>
                  <p className="text-xs text-slate-500 mt-1">Potential revenue at risk</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Related Entities */}
          {alert.relatedEntities && alert.relatedEntities.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Related Entities</CardTitle>
                <CardDescription>Items affected by this alert</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {alert.relatedEntities.map((entity, idx) => (
                    <Badge key={idx} variant="outline" className="py-1.5 px-3">
                      <span className="text-xs text-slate-500 mr-2 capitalize">{entity.type}:</span>
                      {entity.name}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Related Actions */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Related Actions</CardTitle>
                <CardDescription>Tasks created to address this alert</CardDescription>
              </div>
              <Button size="sm" asChild>
                <Link href={`/workspaces/${workspaceId}/pricing/actions`}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Action
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {relatedActions.length === 0 ? (
                <p className="text-slate-500 text-center py-4">
                  No actions created yet for this alert
                </p>
              ) : (
                <div className="space-y-3">
                  {relatedActions.map((action) => (
                    <div
                      key={action.id}
                      className="flex items-center justify-between rounded-lg border p-4 dark:border-slate-700"
                    >
                      <div>
                        <h4 className="font-medium text-slate-900 dark:text-white">
                          {action.title}
                        </h4>
                        <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                          {action.assigneeName && (
                            <span className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {action.assigneeName}
                            </span>
                          )}
                          {action.dueDate && (
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Due: {action.dueDate}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={
                          action.status === "completed" ? "default" :
                          action.status === "in_progress" ? "secondary" :
                          "outline"
                        }>
                          {action.status.replace("_", " ")}
                        </Badge>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/workspaces/${workspaceId}/pricing/actions/${action.id}`}>
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Resolution Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Resolution</CardTitle>
              <CardDescription>Update alert status and add resolution notes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Status
                </label>
                <Select value={status} onValueChange={(v) => setStatus(v as AlertStatus)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="acknowledged">Acknowledged</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="dismissed">Dismissed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Assign To
                </label>
                <Select value={assignee} onValueChange={setAssignee}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select assignee" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="U001">Maria Garcia</SelectItem>
                    <SelectItem value="U002">Carlos Rodriguez</SelectItem>
                    <SelectItem value="U003">Ana Martinez</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Resolution Notes
                </label>
                <Textarea
                  className="mt-1"
                  placeholder="Add notes about how this alert was resolved..."
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  className="flex-1"
                  onClick={handleResolve}
                  disabled={status === alert.status}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Update Alert
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900/30">
                      <MessageSquare className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="w-px h-full bg-slate-200 dark:bg-slate-700" />
                  </div>
                  <div className="pb-4">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Alert created
                    </p>
                    <p className="text-xs text-slate-500">{formatDate(alert.createdAt)}</p>
                  </div>
                </div>

                {alert.status !== "open" && (
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center dark:bg-amber-900/30">
                        <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      </div>
                      {alert.status !== "acknowledged" && (
                        <div className="w-px h-full bg-slate-200 dark:bg-slate-700" />
                      )}
                    </div>
                    <div className="pb-4">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        Status changed to {alert.status.replace("_", " ")}
                      </p>
                      <p className="text-xs text-slate-500">{formatDate(alert.updatedAt)}</p>
                      {alert.assigneeName && (
                        <p className="text-xs text-slate-500">Assigned to {alert.assigneeName}</p>
                      )}
                    </div>
                  </div>
                )}

                {alert.status === "resolved" && (
                  <div className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center dark:bg-green-900/30">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        Alert resolved
                      </p>
                      <p className="text-xs text-slate-500">{formatDate(alert.resolvedAt || alert.updatedAt)}</p>
                      {alert.resolution && (
                        <p className="text-sm text-slate-600 mt-1">{alert.resolution}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
