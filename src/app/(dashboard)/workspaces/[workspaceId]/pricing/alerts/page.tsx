"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertList } from "@/features/pricing/components/alerts/alert-list";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import {
  Bell,
  AlertTriangle,
  CheckCircle,
  Clock,
  Filter,
  TrendingUp,
} from "lucide-react";

import { pricingAlerts } from "@/features/pricing/data/mock-data";

export default function AlertsPage() {
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Filter alerts
  const filteredAlerts = pricingAlerts.filter((alert) => {
    if (severityFilter !== "all" && alert.severity !== severityFilter) return false;
    if (categoryFilter !== "all" && alert.category !== categoryFilter) return false;
    if (statusFilter !== "all" && alert.status !== statusFilter) return false;
    return true;
  });

  // Group by status
  const openAlerts = pricingAlerts.filter((a) => a.status === "open");
  const acknowledgedAlerts = pricingAlerts.filter((a) => a.status === "acknowledged");
  const inProgressAlerts = pricingAlerts.filter((a) => a.status === "in_progress");
  const resolvedAlerts = pricingAlerts.filter((a) => a.status === "resolved" || a.status === "dismissed");

  // Calculate metrics
  const criticalCount = pricingAlerts.filter((a) => a.severity === "critical" && a.status !== "resolved").length;
  const totalImpact = pricingAlerts
    .filter((a) => a.status !== "resolved")
    .reduce((sum, a) => sum + (a.impact || 0), 0);
  const avgResolutionTime = 2.3; // Mock value in days

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Alert Center
          </h1>
          <p className="mt-1 text-slate-500">
            Monitor and resolve pricing alerts and anomalies
          </p>
        </div>
        <div className="flex items-center gap-2">
          {criticalCount > 0 && (
            <Badge variant="destructive" className="text-sm">
              <AlertTriangle className="mr-1 h-4 w-4" />
              {criticalCount} Critical
            </Badge>
          )}
        </div>
      </div>

      {/* Alert KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Open Alerts"
          value={openAlerts.length.toString()}
          change={-2}
          changeLabel="vs last week"
          trend="down"
          trendPositive={true}
          icon={Bell}
        />
        <KPICard
          title="Critical Alerts"
          value={criticalCount.toString()}
          change={criticalCount > 0 ? 5 : -10}
          changeLabel={criticalCount > 0 ? "need attention" : "cleared"}
          trend={criticalCount > 0 ? "up" : "down"}
          trendPositive={criticalCount === 0}
          icon={AlertTriangle}
        />
        <KPICard
          title="Total Impact"
          value={totalImpact.toLocaleString()}
          unit="USD M"
          icon={TrendingUp}
        />
        <KPICard
          title="Avg Resolution Time"
          value={avgResolutionTime.toFixed(1)}
          unit="days"
          change={-0.5}
          changeLabel="improvement"
          trend="down"
          trendPositive={true}
          icon={Clock}
        />
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-4 py-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Filters:</span>
          </div>
          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severity</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="warning">Warning</SelectItem>
              <SelectItem value="info">Info</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="discount">Discount</SelectItem>
              <SelectItem value="margin">Margin</SelectItem>
              <SelectItem value="regional">Regional</SelectItem>
              <SelectItem value="promo">Promotion</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="acknowledged">Acknowledged</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
          {(severityFilter !== "all" || categoryFilter !== "all" || statusFilter !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSeverityFilter("all");
                setCategoryFilter("all");
                setStatusFilter("all");
              }}
            >
              Clear filters
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Alerts by Status Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:grid-cols-none lg:inline-flex">
          <TabsTrigger value="all" className="gap-2">
            All
            <Badge variant="secondary" className="ml-1">{filteredAlerts.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="open" className="gap-2">
            Open
            <Badge variant="destructive" className="ml-1">{openAlerts.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="acknowledged" className="gap-2">
            Acknowledged
            <Badge variant="secondary" className="ml-1">{acknowledgedAlerts.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="in_progress" className="gap-2">
            In Progress
            <Badge variant="secondary" className="ml-1">{inProgressAlerts.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="resolved" className="gap-2">
            Resolved
            <Badge variant="secondary" className="ml-1">{resolvedAlerts.length}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <AlertList
            alerts={filteredAlerts}
            emptyMessage="No alerts match your filters"
          />
        </TabsContent>

        <TabsContent value="open" className="mt-6">
          <AlertList
            alerts={openAlerts}
            emptyMessage="No open alerts"
          />
        </TabsContent>

        <TabsContent value="acknowledged" className="mt-6">
          <AlertList
            alerts={acknowledgedAlerts}
            emptyMessage="No acknowledged alerts"
          />
        </TabsContent>

        <TabsContent value="in_progress" className="mt-6">
          <AlertList
            alerts={inProgressAlerts}
            emptyMessage="No alerts in progress"
          />
        </TabsContent>

        <TabsContent value="resolved" className="mt-6">
          <AlertList
            alerts={resolvedAlerts}
            emptyMessage="No resolved alerts"
          />
        </TabsContent>
      </Tabs>

      {/* Alert Summary by Category */}
      <Card>
        <CardHeader>
          <CardTitle>Alerts by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["discount", "margin", "regional", "promo"].map((category) => {
              const categoryAlerts = pricingAlerts.filter(
                (a) => a.category === category && a.status !== "resolved"
              );
              const categoryImpact = categoryAlerts.reduce((sum, a) => sum + (a.impact || 0), 0);
              const criticalInCategory = categoryAlerts.filter((a) => a.severity === "critical").length;

              const categoryLabels: Record<string, string> = {
                discount: "Discount",
                margin: "Channel Margin",
                regional: "Regional Pricing",
                promo: "Promotions",
              };

              return (
                <div
                  key={category}
                  className="rounded-lg border p-4 dark:border-slate-700"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-slate-900 dark:text-white">
                      {categoryLabels[category]}
                    </h3>
                    {criticalInCategory > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {criticalInCategory} critical
                      </Badge>
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-500">Active Alerts</span>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {categoryAlerts.length}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-500">Impact</span>
                      <span className="font-medium text-red-600">
                        {categoryImpact.toLocaleString()} USD M
                      </span>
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
