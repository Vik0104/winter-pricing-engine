"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import { MarginTrendChart } from "@/features/pricing/components/charts/margin-trend-chart";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  GitBranch,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ArrowRight,
  BarChart3,
  AlertTriangle,
} from "lucide-react";

import { channelMarginData, channelComparison, pricingAlerts } from "@/features/pricing/data/mock-data";

export default function ChannelMarginPage() {
  const workspaceId = useWorkspaceId();

  // Calculate summary metrics
  const avgMargin = channelComparison.reduce((sum, c) => sum + c.avgMargin, 0) / channelComparison.length;
  const totalVolume = channelComparison.reduce((sum, c) => sum + c.volume, 0);
  const marginAlerts = pricingAlerts.filter(a => a.category === "margin" && a.status !== "resolved");

  // Best and worst performing channels
  const sortedChannels = [...channelComparison].sort((a, b) => b.marginPercent - a.marginPercent);
  const bestChannel = sortedChannels[0];
  const worstChannel = sortedChannels[sortedChannels.length - 1];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Channel Margin Analysis
          </h1>
          <p className="mt-1 text-slate-500">
            Analyze sell-in vs sell-out pricing and margin performance by channel
          </p>
        </div>
        {marginAlerts.length > 0 && (
          <Badge variant="destructive" className="text-sm">
            <AlertTriangle className="mr-1 h-4 w-4" />
            {marginAlerts.length} margin alerts
          </Badge>
        )}
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Avg Channel Margin"
          value={avgMargin.toFixed(0)}
          unit="USD/Lt"
          change={3.2}
          trend="up"
          trendPositive={true}
          icon={DollarSign}
        />
        <KPICard
          title="Best Performer"
          value={bestChannel.channel}
          change={bestChannel.marginPercent}
          changeLabel="margin %"
          trend="up"
          trendPositive={true}
          icon={TrendingUp}
        />
        <KPICard
          title="Needs Attention"
          value={worstChannel.channel}
          change={worstChannel.marginPercent}
          changeLabel="margin %"
          trend="down"
          trendPositive={false}
          icon={TrendingDown}
        />
        <KPICard
          title="Total Volume"
          value={(totalVolume / 1000).toFixed(0)}
          unit="K Lt"
          icon={GitBranch}
        />
      </div>

      {/* Quick Navigation */}
      <Link href={`/workspaces/${workspaceId}/pricing/channel/trends`}>
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900/30">
                <BarChart3 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Margin Trends Over Time
                </h3>
                <p className="text-sm text-slate-500">
                  Track sell-in and sell-out price evolution by channel and product
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-slate-400" />
          </CardContent>
        </Card>
      </Link>

      {/* Channel Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Channel Comparison</CardTitle>
          <CardDescription>Sell-in vs sell-out pricing across channels</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={channelComparison}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis
                dataKey="channel"
                tick={{ fill: '#64748b', fontSize: 11 }}
              />
              <YAxis
                tickFormatter={(value) => value.toLocaleString()}
                tick={{ fill: '#64748b', fontSize: 11 }}
                label={{
                  value: "USD/Lt",
                  angle: -90,
                  position: "insideLeft",
                  style: { textAnchor: 'middle', fill: '#64748b', fontSize: 12 }
                }}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const channel = channelComparison.find((c) => c.channel === label);
                    return (
                      <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800 dark:border-slate-700">
                        <p className="font-semibold">{label}</p>
                        <div className="mt-2 space-y-1 text-sm">
                          <p>Sell-Out: {channel?.avgSellOut.toLocaleString()} USD/Lt</p>
                          <p>Sell-In: {channel?.avgSellIn.toLocaleString()} USD/Lt</p>
                          <p className="font-medium text-green-600 pt-1 border-t mt-2">
                            Margin: +{channel?.avgMargin.toLocaleString()} USD/Lt ({channel?.marginPercent.toFixed(1)}%)
                          </p>
                          <p className="text-slate-500">Volume Share: {channel?.volumeShare.toFixed(1)}%</p>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend />
              <Bar dataKey="avgSellIn" name="Sell-In Price" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="avgSellOut" name="Sell-Out Price" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Margin Trend for Top Channel */}
      <MarginTrendChart
        data={channelMarginData[0].data}
        title="Margin Trend - Modern Trade"
        product={channelMarginData[0].product}
        channel={channelMarginData[0].channel}
        avgMargin={channelMarginData[0].avgMargin}
        marginTrend={channelMarginData[0].marginTrend}
        gapVariance={channelMarginData[0].gapVariance}
      />

      {/* Channel Detail Table */}
      <Card>
        <CardHeader>
          <CardTitle>Channel Performance Summary</CardTitle>
          <CardDescription>Detailed margin metrics by channel</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-slate-700">
                  <th className="pb-3 text-left text-sm font-medium text-slate-500">Channel</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Avg Sell-In</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Avg Sell-Out</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Margin</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Margin %</th>
                  <th className="pb-3 text-right text-sm font-medium text-slate-500">Volume Share</th>
                  <th className="pb-3 text-center text-sm font-medium text-slate-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {sortedChannels.map((channel) => {
                  const isAboveAvg = channel.marginPercent > 40;
                  const isBelowAvg = channel.marginPercent < 39;

                  return (
                    <tr key={channel.channel} className="border-b dark:border-slate-700 last:border-0">
                      <td className="py-3 font-medium text-slate-900 dark:text-white">
                        {channel.channel}
                      </td>
                      <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                        {channel.avgSellIn.toLocaleString()} USD/Lt
                      </td>
                      <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                        {channel.avgSellOut.toLocaleString()} USD/Lt
                      </td>
                      <td className="py-3 text-center font-medium text-green-600">
                        +{channel.avgMargin.toLocaleString()} USD/Lt
                      </td>
                      <td className="py-3 text-center font-medium text-slate-900 dark:text-white">
                        {channel.marginPercent.toFixed(1)}%
                      </td>
                      <td className="py-3 text-right text-slate-600 dark:text-slate-400">
                        {channel.volumeShare.toFixed(1)}%
                      </td>
                      <td className="py-3 text-center">
                        <Badge variant={isAboveAvg ? "default" : isBelowAvg ? "destructive" : "secondary"}>
                          {isAboveAvg ? "Strong" : isBelowAvg ? "Weak" : "Average"}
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
