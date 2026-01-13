"use client";

import React from "react";
import dynamic from "next/dynamic";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import { AlertList } from "@/features/pricing/components/alerts/alert-list";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

// Dynamic imports for heavy chart components
const DiscountScatterPlot = dynamic(
  () => import("@/features/pricing/components/charts/discount-scatter-plot").then(mod => ({ default: mod.DiscountScatterPlot })),
  { ssr: false, loading: () => <div className="h-[400px] animate-pulse bg-slate-100 rounded-lg" /> }
);

const MarginTrendChart = dynamic(
  () => import("@/features/pricing/components/charts/margin-trend-chart").then(mod => ({ default: mod.MarginTrendChart })),
  { ssr: false, loading: () => <div className="h-[400px] animate-pulse bg-slate-100 rounded-lg" /> }
);
import {
  DollarSign,
  Percent,
  TrendingUp,
  AlertTriangle,
  Target,
  CheckCircle,
} from "lucide-react";

// Import mock data
import {
  kpiMetrics,
  discountScatterData,
  channelMarginData,
  pricingAlerts,
  priorityAreas,
} from "@/features/pricing/data/mock-data";

export default function PricingOverviewPage() {
  const workspaceId = useWorkspaceId();

  // Get open alerts
  const openAlerts = pricingAlerts.filter(
    (alert) => alert.status === "open" || alert.status === "acknowledged" || alert.status === "in_progress"
  );

  // Get the first channel's margin data for the chart
  const marginData = channelMarginData[0];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Pricing Diagnostic Overview
          </h1>
          <p className="mt-1 text-slate-500">
            Monitor key pricing metrics and identify optimization opportunities
          </p>
        </div>
        <Badge variant="outline" className="text-sm">
          Last updated: Today
        </Badge>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
        <KPICard
          title="Revenue Opportunity"
          value="5.1-7.4"
          unit="USD Bn"
          change={12.5}
          trend="up"
          trendPositive={true}
          icon={DollarSign}
        />
        <KPICard
          title="Avg Discount Rate"
          value="6.2"
          unit="%"
          change={-2.1}
          changeLabel="vs target"
          trend="down"
          trendPositive={false}
          icon={Percent}
        />
        <KPICard
          title="Channel Margin"
          value="105"
          unit="USD/Lt"
          change={3.2}
          trend="up"
          trendPositive={true}
          icon={TrendingUp}
        />
        <KPICard
          title="Open Alerts"
          value={openAlerts.length.toString()}
          change={-4}
          changeLabel="vs last week"
          trend="down"
          trendPositive={true}
          icon={AlertTriangle}
        />
        <KPICard
          title="Promo ROI"
          value="2.3"
          unit="x"
          change={0.4}
          changeLabel="vs target"
          trend="up"
          trendPositive={true}
          icon={Target}
        />
        <KPICard
          title="Price Compliance"
          value="87"
          unit="%"
          change={5}
          trend="up"
          trendPositive={true}
          icon={CheckCircle}
        />
      </div>

      {/* Priority Areas */}
      <Card>
        <CardHeader>
          <CardTitle>Prioritized Areas for Improvement</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {priorityAreas.map((item) => (
              <div
                key={item.area}
                className="flex items-center justify-between rounded-lg border p-4 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                    item.status === "critical"
                      ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                      : item.status === "warning"
                      ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
                      : "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                  }`}>
                    {item.rank}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {item.area}
                    </p>
                    <p className="text-sm text-slate-500">{item.lever}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-semibold text-green-600">
                      {item.opportunityMin === item.opportunityMax
                        ? `${item.opportunityMin} ${item.unit}`
                        : `${item.opportunityMin}-${item.opportunityMax} ${item.unit}`}
                    </p>
                    <p className="text-xs text-slate-500">Opportunity</p>
                  </div>
                  {item.alertCount > 0 && (
                    <Badge variant="destructive" className="ml-2">
                      {item.alertCount} alerts
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <DiscountScatterPlot
          data={discountScatterData}
          averageDiscount={6.2}
          insight="High discount dispersion detected across client segments. Consider standardizing discount policies within segments."
        />
        <MarginTrendChart
          data={marginData.data}
          product={marginData.product}
          channel={marginData.channel}
          avgMargin={marginData.avgMargin}
          marginTrend={marginData.marginTrend}
          gapVariance={marginData.gapVariance}
        />
      </div>

      {/* Recent Alerts */}
      <AlertList
        alerts={openAlerts}
        title="Recent Alerts"
        showViewAll={true}
        viewAllHref={`/workspaces/${workspaceId}/pricing/alerts`}
        maxItems={3}
      />
    </div>
  );
}
