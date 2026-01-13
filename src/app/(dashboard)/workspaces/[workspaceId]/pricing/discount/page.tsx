"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import { DiscountScatterPlot } from "@/features/pricing/components/charts/discount-scatter-plot";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import {
  Percent,
  TrendingDown,
  TrendingUp,
  Users,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Store,
} from "lucide-react";

import { discountScatterData, retailerDiscountStats, pricingAlerts } from "@/features/pricing/data/mock-data";

export default function DiscountManagementPage() {
  const workspaceId = useWorkspaceId();

  // Calculate summary metrics
  const avgDiscount = discountScatterData.reduce((sum, d) => sum + d.discount, 0) / discountScatterData.length;
  const minDiscount = Math.min(...discountScatterData.map(d => d.discount));
  const maxDiscount = Math.max(...discountScatterData.map(d => d.discount));
  const discountAlerts = pricingAlerts.filter(a => a.category === "discount" && a.status !== "resolved");

  // Segment summary
  const segmentSummary = discountScatterData.reduce((acc, d) => {
    if (!acc[d.segment]) {
      acc[d.segment] = { count: 0, totalDiscount: 0, totalSales: 0 };
    }
    acc[d.segment].count += 1;
    acc[d.segment].totalDiscount += d.discount;
    acc[d.segment].totalSales += d.sales;
    return acc;
  }, {} as Record<string, { count: number; totalDiscount: number; totalSales: number }>);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Discount Management
          </h1>
          <p className="mt-1 text-slate-500">
            Analyze and optimize discount policies across clients and segments
          </p>
        </div>
        {discountAlerts.length > 0 && (
          <Badge variant="destructive" className="text-sm">
            <AlertTriangle className="mr-1 h-4 w-4" />
            {discountAlerts.length} active alerts
          </Badge>
        )}
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Average Discount"
          value={avgDiscount.toFixed(1)}
          unit="%"
          change={-0.8}
          changeLabel="vs last month"
          trend="down"
          trendPositive={true}
          icon={Percent}
        />
        <KPICard
          title="Discount Range"
          value={`${minDiscount.toFixed(1)}-${maxDiscount.toFixed(1)}`}
          unit="%"
          icon={TrendingUp}
        />
        <KPICard
          title="Clients Analyzed"
          value={discountScatterData.length.toString()}
          change={3}
          changeLabel="new this month"
          trend="up"
          icon={Users}
        />
        <KPICard
          title="Revenue at Risk"
          value="850"
          unit="USD M"
          change={-12}
          changeLabel="vs last month"
          trend="down"
          trendPositive={true}
          icon={TrendingDown}
        />
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Link href={`/workspaces/${workspaceId}/pricing/discount/variance`}>
          <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900/30">
                  <BarChart3 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    Variance Analysis
                  </h3>
                  <p className="text-sm text-slate-500">
                    Deep dive into discount dispersion by segment
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400" />
            </CardContent>
          </Card>
        </Link>

        <Link href={`/workspaces/${workspaceId}/pricing/discount/retailer`}>
          <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-green-100 p-3 dark:bg-green-900/30">
                  <Store className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    By Retailer
                  </h3>
                  <p className="text-sm text-slate-500">
                    Compare discount bands across retailers
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400" />
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Main Scatter Plot */}
      <DiscountScatterPlot
        data={discountScatterData}
        averageDiscount={avgDiscount}
        title="Discount Distribution by Client"
        description="Bubble size represents volume, color indicates segment"
        insight="High discount dispersion detected across client segments. Consider standardizing discount policies within segments to capture 5.1-7.4 Bn USD opportunity."
      />

      {/* Segment Summary Table */}
      <Card>
        <CardHeader>
          <CardTitle>Segment Summary</CardTitle>
          <CardDescription>Discount performance by client segment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-slate-700">
                  <th className="pb-3 text-left text-sm font-medium text-slate-500">Segment</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Clients</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Avg Discount</th>
                  <th className="pb-3 text-right text-sm font-medium text-slate-500">Total Sales (USD M)</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(segmentSummary).map(([segment, data]) => {
                  const avgSegmentDiscount = data.totalDiscount / data.count;
                  const isHigh = avgSegmentDiscount > avgDiscount + 2;
                  const isLow = avgSegmentDiscount < avgDiscount - 2;

                  return (
                    <tr key={segment} className="border-b dark:border-slate-700 last:border-0">
                      <td className="py-4 font-medium text-slate-900 dark:text-white">
                        {segment}
                      </td>
                      <td className="py-4 text-center text-slate-600 dark:text-slate-400">
                        {data.count}
                      </td>
                      <td className="py-4 text-center">
                        <span className={`font-medium ${
                          isHigh ? "text-red-600" : isLow ? "text-green-600" : "text-slate-900 dark:text-white"
                        }`}>
                          {avgSegmentDiscount.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-4 text-right text-slate-600 dark:text-slate-400">
                        {(data.totalSales / 1000000).toFixed(1)}M
                      </td>
                      <td className="py-4 text-center">
                        <Badge variant={isHigh ? "destructive" : isLow ? "secondary" : "outline"}>
                          {isHigh ? "Above Avg" : isLow ? "Below Avg" : "On Target"}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
