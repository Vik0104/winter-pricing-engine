"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
  ComposedChart,
  Area,
} from "recharts";
import {
  TrendingUp,
  DollarSign,
  Target,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";

import { promoEffectiveness, promotions } from "@/features/pricing/data/mock-data";

export default function PromoEffectivenessPage() {
  // Calculate overall metrics
  const avgROI = promoEffectiveness.reduce((sum, p) => sum + p.roi, 0) / promoEffectiveness.length;
  const avgSalesLift = promoEffectiveness.reduce((sum, p) => sum + p.salesLift, 0) / promoEffectiveness.length;
  const avgCannibalization = promoEffectiveness.reduce((sum, p) => sum + p.cannibalization, 0) / promoEffectiveness.length;
  const totalIncrementalSales = promoEffectiveness.reduce((sum, p) => sum + p.incrementalSales, 0);
  const totalSpend = promoEffectiveness.reduce((sum, p) => sum + p.spend, 0);

  // ROI comparison data
  const roiComparisonData = promoEffectiveness.map((p) => ({
    name: p.promoName.length > 15 ? p.promoName.substring(0, 15) + "..." : p.promoName,
    fullName: p.promoName,
    roi: p.roi,
    target: 2.0,
    type: p.type,
  }));

  // Sales lift data
  const salesLiftData = promoEffectiveness.map((p) => ({
    name: p.promoName.length > 15 ? p.promoName.substring(0, 15) + "..." : p.promoName,
    fullName: p.promoName,
    salesLift: p.salesLift,
    cannibalization: p.cannibalization,
    netLift: p.salesLift - p.cannibalization,
  }));

  // Spend vs Impact data
  const spendImpactData = promoEffectiveness.map((p) => ({
    name: p.promoName.length > 12 ? p.promoName.substring(0, 12) + "..." : p.promoName,
    fullName: p.promoName,
    spend: p.spend / 1000000,
    incrementalSales: p.incrementalSales / 1000000,
    efficiency: (p.incrementalSales / p.spend).toFixed(2),
  }));

  const formatCurrency = (value: number) => {
    if (value >= 1000) return `${(value / 1000).toFixed(1)}B`;
    return `${value.toFixed(0)}M`;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Promotion Effectiveness
        </h1>
        <p className="mt-1 text-slate-500">
          Analyze ROI, sales lift, and cannibalization across promotions
        </p>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <KPICard
          title="Average ROI"
          value={avgROI.toFixed(1)}
          unit="x"
          change={avgROI > 2 ? 15 : -10}
          changeLabel={avgROI > 2 ? "above target" : "below target"}
          trend={avgROI > 2 ? "up" : "down"}
          trendPositive={avgROI > 2}
          icon={TrendingUp}
        />
        <KPICard
          title="Avg Sales Lift"
          value={avgSalesLift.toFixed(1)}
          unit="%"
          icon={Target}
        />
        <KPICard
          title="Avg Cannibalization"
          value={avgCannibalization.toFixed(1)}
          unit="%"
          trend="up"
          trendPositive={false}
          icon={AlertTriangle}
        />
        <KPICard
          title="Total Incremental"
          value={formatCurrency(totalIncrementalSales / 1000000)}
          unit="USD"
          icon={DollarSign}
        />
        <KPICard
          title="Total Spend"
          value={formatCurrency(totalSpend / 1000000)}
          unit="USD"
          icon={DollarSign}
        />
      </div>

      {/* ROI Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>ROI by Promotion</CardTitle>
          <CardDescription>Compare return on investment across promotions</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart
              data={roiComparisonData}
              margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                height={80}
                tick={{ fill: '#64748b', fontSize: 11 }}
              />
              <YAxis
                tickFormatter={(value) => `${value}x`}
                tick={{ fill: '#64748b', fontSize: 11 }}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
                        <p className="font-semibold">{data.fullName}</p>
                        <div className="mt-2 space-y-1 text-sm">
                          <p>ROI: <span className={`font-medium ${data.roi >= 2 ? "text-green-600" : "text-amber-600"}`}>{data.roi.toFixed(1)}x</span></p>
                          <p>Target: 2.0x</p>
                          <p>Type: {data.type}</p>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend />
              <Bar dataKey="roi" name="ROI" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Line
                type="monotone"
                dataKey="target"
                name="Target ROI"
                stroke="#EF4444"
                strokeDasharray="5 5"
                strokeWidth={2}
                dot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Sales Lift vs Cannibalization */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Lift vs Cannibalization</CardTitle>
            <CardDescription>Net promotional impact after accounting for cannibalization</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart
                data={salesLiftData}
                margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="name"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                />
                <YAxis
                  tickFormatter={(value) => `${value}%`}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
                          <p className="font-semibold">{data.fullName}</p>
                          <div className="mt-2 space-y-1 text-sm">
                            <p>Sales Lift: <span className="text-green-600">+{data.salesLift}%</span></p>
                            <p>Cannibalization: <span className="text-red-600">-{data.cannibalization}%</span></p>
                            <p className="font-medium pt-1 border-t mt-2">
                              Net Lift: <span className={data.netLift > 0 ? "text-green-600" : "text-red-600"}>
                                {data.netLift > 0 ? "+" : ""}{data.netLift}%
                              </span>
                            </p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend />
                <Bar dataKey="salesLift" name="Sales Lift" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="cannibalization" name="Cannibalization" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Spend vs Incremental Sales */}
        <Card>
          <CardHeader>
            <CardTitle>Spend vs Incremental Sales</CardTitle>
            <CardDescription>Investment efficiency by promotion</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart
                data={spendImpactData}
                margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="name"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                />
                <YAxis
                  tickFormatter={(value) => `${value}M`}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  label={{
                    value: "USD (Millions)",
                    angle: -90,
                    position: "insideLeft",
                    style: { textAnchor: 'middle', fill: '#64748b', fontSize: 12 }
                  }}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
                          <p className="font-semibold">{data.fullName}</p>
                          <div className="mt-2 space-y-1 text-sm">
                            <p>Spend: {data.spend.toFixed(0)}M USD</p>
                            <p>Incremental Sales: {data.incrementalSales.toFixed(0)}M USD</p>
                            <p className="font-medium pt-1 border-t mt-2">
                              Efficiency: {data.efficiency}x
                            </p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend />
                <Bar dataKey="spend" name="Spend" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="incrementalSales" name="Incremental Sales" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Promotion Detail Table */}
      <Card>
        <CardHeader>
          <CardTitle>Promotion Performance Summary</CardTitle>
          <CardDescription>Detailed metrics for each promotion</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-slate-700">
                  <th className="pb-3 text-left text-sm font-medium text-slate-500">Promotion</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Type</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Sales Lift</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Cannib.</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Net Lift</th>
                  <th className="pb-3 text-right text-sm font-medium text-slate-500">Spend</th>
                  <th className="pb-3 text-right text-sm font-medium text-slate-500">Incremental</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">ROI</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {promoEffectiveness.map((promo) => {
                  const netLift = promo.salesLift - promo.cannibalization;
                  const isGoodROI = promo.roi >= 2;
                  const isHighCannib = promo.cannibalization > 10;

                  return (
                    <tr key={promo.promoId} className="border-b dark:border-slate-700 last:border-0">
                      <td className="py-3 font-medium text-slate-900 dark:text-white">
                        {promo.promoName}
                      </td>
                      <td className="py-3 text-center">
                        <Badge variant="outline" className="capitalize">
                          {promo.type}
                        </Badge>
                      </td>
                      <td className="py-3 text-center text-green-600 font-medium">
                        +{promo.salesLift}%
                      </td>
                      <td className="py-3 text-center">
                        <span className={isHighCannib ? "text-red-600 font-medium" : "text-slate-600"}>
                          -{promo.cannibalization}%
                        </span>
                      </td>
                      <td className="py-3 text-center font-medium">
                        <span className={netLift > 0 ? "text-green-600" : "text-red-600"}>
                          {netLift > 0 ? "+" : ""}{netLift}%
                        </span>
                      </td>
                      <td className="py-3 text-right text-slate-600 dark:text-slate-400">
                        {(promo.spend / 1000000).toFixed(0)}M
                      </td>
                      <td className="py-3 text-right text-slate-600 dark:text-slate-400">
                        {(promo.incrementalSales / 1000000).toFixed(0)}M
                      </td>
                      <td className="py-3 text-center">
                        <span className={`font-semibold ${isGoodROI ? "text-green-600" : "text-amber-600"}`}>
                          {promo.roi.toFixed(1)}x
                        </span>
                      </td>
                      <td className="py-3 text-center">
                        <Badge variant={isGoodROI ? "default" : isHighCannib ? "destructive" : "secondary"}>
                          {isGoodROI ? "Strong" : isHighCannib ? "Review" : "Average"}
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

      {/* Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            Key Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <p className="text-sm font-medium text-green-800 dark:text-green-200">
                <strong>High Performer:</strong> Loyalty Points x2 achieved 2.8x ROI with only 5% cannibalization.
                Consider expanding loyalty-based promotions.
              </p>
            </div>
            <div className="rounded-lg bg-amber-50 p-4 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
              <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
                <strong>Optimization Opportunity:</strong> Summer Sale shows high cannibalization (15%).
                Consider narrowing SKU selection or adjusting timing.
              </p>
            </div>
            <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                <strong>Recommendation:</strong> Average ROI is {avgROI.toFixed(1)}x.
                Focus on promotions with net lift &gt;10% and cannibalization &lt;10% to maximize returns.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
