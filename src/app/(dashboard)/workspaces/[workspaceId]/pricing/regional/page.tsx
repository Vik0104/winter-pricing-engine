"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import { RegionalPriceHeatmap } from "@/features/pricing/components/charts/regional-price-heatmap";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import {
  MapPin,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ArrowRight,
  BarChart3,
} from "lucide-react";

import { regionalPriceData, pricingAlerts } from "@/features/pricing/data/mock-data";

export default function RegionalPricingPage() {
  const workspaceId = useWorkspaceId();

  // Calculate summary metrics
  const regions = [...new Set(regionalPriceData.map((d) => d.region))];
  const brands = [...new Set(regionalPriceData.map((d) => d.brand))];

  const avgPriceIndex = regionalPriceData.reduce((sum, d) => sum + d.priceIndex, 0) / regionalPriceData.length;
  const maxDeviation = Math.max(...regionalPriceData.map((d) => Math.abs(d.variance)));
  const totalVolume = regionalPriceData.reduce((sum, d) => sum + d.volume, 0);

  const regionalAlerts = pricingAlerts.filter(a => a.category === "regional" && a.status !== "resolved");

  // Regions with high price deviation
  const highDeviationRegions = [...new Set(
    regionalPriceData
      .filter((d) => Math.abs(d.variance) > 3)
      .map((d) => d.region)
  )];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Regional Pricing Analysis
          </h1>
          <p className="mt-1 text-slate-500">
            Compare pricing across regions and identify alignment opportunities
          </p>
        </div>
        {regionalAlerts.length > 0 && (
          <Badge variant="destructive" className="text-sm">
            <AlertTriangle className="mr-1 h-4 w-4" />
            {regionalAlerts.length} regional alerts
          </Badge>
        )}
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Regions Analyzed"
          value={regions.length.toString()}
          icon={MapPin}
        />
        <KPICard
          title="Avg Price Index"
          value={avgPriceIndex.toFixed(1)}
          change={avgPriceIndex - 100}
          changeLabel="vs base"
          trend={avgPriceIndex > 100 ? "up" : "down"}
          icon={TrendingUp}
        />
        <KPICard
          title="Max Deviation"
          value={maxDeviation.toFixed(1)}
          unit="%"
          change={maxDeviation > 5 ? 15 : -5}
          changeLabel={maxDeviation > 5 ? "needs review" : "within range"}
          trend={maxDeviation > 5 ? "up" : "down"}
          trendPositive={maxDeviation <= 5}
          icon={TrendingDown}
        />
        <KPICard
          title="Total Volume"
          value={totalVolume.toFixed(1)}
          unit="MM Lt"
          icon={BarChart3}
        />
      </div>

      {/* Quick Navigation */}
      <Link href={`/workspaces/${workspaceId}/pricing/regional/comparison`}>
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-purple-100 p-3 dark:bg-purple-900/30">
                <BarChart3 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Region Comparison
                </h3>
                <p className="text-sm text-slate-500">
                  Side-by-side comparison of pricing across all regions
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-slate-400" />
          </CardContent>
        </Card>
      </Link>

      {/* Price Index Heatmap */}
      <RegionalPriceHeatmap
        data={regionalPriceData}
        title="Regional Price Index by Brand"
        baseRegion="Norte"
        insight={`${highDeviationRegions.length} regions show price deviation >3% from base. Consider implementing region-based pricing policy to capture 2.1 Bn USD opportunity.`}
      />

      {/* Region Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {regions.map((region) => {
          const regionData = regionalPriceData.filter((d) => d.region === region);
          const avgIndex = regionData.reduce((sum, d) => sum + d.priceIndex, 0) / regionData.length;
          const regionVolume = regionData.reduce((sum, d) => sum + d.volume, 0);
          const hasHighDeviation = regionData.some((d) => Math.abs(d.variance) > 3);

          return (
            <Card key={region}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-slate-500" />
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {region}
                    </h3>
                  </div>
                  {hasHighDeviation && (
                    <Badge variant="destructive" className="text-xs">
                      Review
                    </Badge>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-500">Avg Price Index</span>
                    <span className={`font-medium ${
                      avgIndex > 102 ? "text-red-600" : avgIndex < 98 ? "text-blue-600" : "text-green-600"
                    }`}>
                      {avgIndex.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-500">Volume</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {regionVolume.toFixed(1)} MM Lt
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-500">Brands</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {regionData.length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Brand Summary Table */}
      <Card>
        <CardHeader>
          <CardTitle>Brand Price Summary Across Regions</CardTitle>
          <CardDescription>Average price index and volume by brand</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-slate-700">
                  <th className="pb-3 text-left text-sm font-medium text-slate-500">Brand</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Min Index</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Max Index</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Range</th>
                  <th className="pb-3 text-right text-sm font-medium text-slate-500">Total Volume</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {brands.map((brand) => {
                  const brandData = regionalPriceData.filter((d) => d.brand === brand);
                  const minIndex = Math.min(...brandData.map((d) => d.priceIndex));
                  const maxIndex = Math.max(...brandData.map((d) => d.priceIndex));
                  const range = maxIndex - minIndex;
                  const brandVolume = brandData.reduce((sum, d) => sum + d.volume, 0);
                  const hasHighRange = range > 6;

                  return (
                    <tr key={brand} className="border-b dark:border-slate-700 last:border-0">
                      <td className="py-3 font-medium text-slate-900 dark:text-white">
                        {brand}
                      </td>
                      <td className="py-3 text-center text-blue-600">
                        {minIndex}
                      </td>
                      <td className="py-3 text-center text-red-600">
                        {maxIndex}
                      </td>
                      <td className="py-3 text-center">
                        <span className={`font-medium ${hasHighRange ? "text-amber-600" : "text-green-600"}`}>
                          {range}
                        </span>
                      </td>
                      <td className="py-3 text-right text-slate-600 dark:text-slate-400">
                        {brandVolume.toFixed(1)} MM Lt
                      </td>
                      <td className="py-3 text-center">
                        <Badge variant={hasHighRange ? "destructive" : "secondary"}>
                          {hasHighRange ? "High Variance" : "Aligned"}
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
