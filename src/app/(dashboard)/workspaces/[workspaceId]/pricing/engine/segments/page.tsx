"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import {
  Layers,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Filter,
  BarChart3,
  Users,
  DollarSign,
  Activity,
} from "lucide-react";

import { priceSegments, segmentClusters } from "@/features/pricing/data/engine-mock-data";

// Dynamic import for chart
const SegmentClusterChart = dynamic(
  () => import("recharts").then((mod) => {
    const { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ZAxis } = mod;

    return function Chart({ data }: { data: typeof priceSegments }) {
      const chartData = data.map((seg) => ({
        name: seg.name,
        revenueShare: seg.revenueShare,
        marginContribution: seg.marginContribution,
        elasticity: Math.abs(seg.avgElasticity),
        position: seg.competitivePosition,
        score: seg.dynamicScore,
      }));

      const colors = {
        leader: "#22c55e",
        parity: "#f59e0b",
        follower: "#ef4444",
      };

      return (
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis
              dataKey="revenueShare"
              name="Revenue Share"
              unit="%"
              tick={{ fill: "#64748b", fontSize: 11 }}
              label={{ value: "Revenue Share (%)", position: "bottom", offset: 0, fill: "#64748b" }}
            />
            <YAxis
              dataKey="marginContribution"
              name="Margin"
              unit="%"
              tick={{ fill: "#64748b", fontSize: 11 }}
              label={{ value: "Margin Contribution (%)", angle: -90, position: "insideLeft", fill: "#64748b" }}
            />
            <ZAxis dataKey="score" range={[100, 500]} name="Dynamic Score" />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-lg border dark:border-slate-700">
                      <p className="font-semibold text-slate-900 dark:text-white">{data.name}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Revenue: {data.revenueShare}%</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Margin: {data.marginContribution}%</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Elasticity: -{data.elasticity}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Score: {data.score}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend />
            <Scatter name="Leader" data={chartData.filter(d => d.position === "leader")} fill={colors.leader} />
            <Scatter name="Parity" data={chartData.filter(d => d.position === "parity")} fill={colors.parity} />
            <Scatter name="Follower" data={chartData.filter(d => d.position === "follower")} fill={colors.follower} />
          </ScatterChart>
        </ResponsiveContainer>
      );
    };
  }),
  { ssr: false, loading: () => <div className="h-[400px] animate-pulse bg-slate-100 dark:bg-slate-800 rounded-lg" /> }
);

export default function SegmentsPage() {
  const workspaceId = useWorkspaceId();
  const [positionFilter, setPositionFilter] = useState("all");

  const filteredSegments = priceSegments.filter(
    (seg) => positionFilter === "all" || seg.competitivePosition === positionFilter
  );

  const getPositionBadge = (position: string) => {
    switch (position) {
      case "leader":
        return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Leader</Badge>;
      case "parity":
        return <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">Parity</Badge>;
      case "follower":
        return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Follower</Badge>;
      default:
        return null;
    }
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return <Badge className="bg-green-100 text-green-700">High</Badge>;
    if (score >= 60) return <Badge className="bg-amber-100 text-amber-700">Medium</Badge>;
    return <Badge className="bg-red-100 text-red-700">Low</Badge>;
  };

  const totalRevenue = priceSegments.reduce((sum, s) => sum + s.revenueShare, 0);
  const avgMargin = priceSegments.reduce((sum, s) => sum + s.marginContribution, 0) / priceSegments.length;
  const avgElasticity = priceSegments.reduce((sum, s) => sum + s.avgElasticity, 0) / priceSegments.length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Price Segments</h1>
          <p className="mt-1 text-slate-500">
            Dynamic segmentation with granular, fact-based clustering
          </p>
        </div>
        <Button>
          <Layers className="mr-2 h-4 w-4" />
          Create Segment
        </Button>
      </div>

      {/* Summary KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <Layers className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{priceSegments.length}</p>
                <p className="text-sm text-slate-500">Active Segments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalRevenue.toFixed(0)}%</p>
                <p className="text-sm text-slate-500">Total Coverage</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <BarChart3 className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{avgMargin.toFixed(1)}%</p>
                <p className="text-sm text-slate-500">Avg Margin</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                <Activity className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{avgElasticity.toFixed(2)}</p>
                <p className="text-sm text-slate-500">Avg Elasticity</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cluster Visualization */}
      <Card>
        <CardHeader>
          <CardTitle>Segment Cluster Analysis</CardTitle>
          <CardDescription>
            Segments plotted by revenue share vs margin contribution. Bubble size indicates dynamic score.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SegmentClusterChart data={priceSegments} />
        </CardContent>
      </Card>

      {/* Filter and Segment Grid */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">All Segments</h2>
        <Select value={positionFilter} onValueChange={setPositionFilter}>
          <SelectTrigger className="w-[180px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filter by position" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Positions</SelectItem>
            <SelectItem value="leader">Leader</SelectItem>
            <SelectItem value="parity">Parity</SelectItem>
            <SelectItem value="follower">Follower</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Segment Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredSegments.map((segment) => (
          <Link
            key={segment.id}
            href={`/workspaces/${workspaceId}/pricing/engine/segments/${segment.id}`}
          >
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-base line-clamp-1">{segment.name}</CardTitle>
                  {getPositionBadge(segment.competitivePosition)}
                </div>
                <CardDescription className="line-clamp-2">{segment.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Revenue Share</span>
                    <span className="font-semibold text-green-600">{segment.revenueShare}%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Margin</span>
                    <span className="font-semibold">{segment.marginContribution}%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Elasticity</span>
                    <span className="font-medium">{segment.avgElasticity.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Products</span>
                    <span>{segment.productCount} ({segment.skuCount} SKUs)</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Dynamic Score</span>
                    {getScoreBadge(segment.dynamicScore)}
                  </div>
                  <div className="flex flex-wrap gap-1 pt-2">
                    {segment.criteria.slice(0, 3).map((criterion) => (
                      <Badge key={criterion} variant="outline" className="text-xs">
                        {criterion.replace("_", " ")}
                      </Badge>
                    ))}
                    {segment.criteria.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{segment.criteria.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Clusters Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Segment Clusters</CardTitle>
          <CardDescription>Automatic clustering of segments based on similar characteristics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            {segmentClusters.map((cluster) => (
              <div
                key={cluster.id}
                className="p-4 rounded-lg border dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-slate-900 dark:text-white">{cluster.name}</h3>
                  <Badge variant="outline">{cluster.segments.length} segments</Badge>
                </div>
                <p className="text-sm text-slate-500 mb-3">
                  Method: {cluster.clusteringMethod} | Score: {cluster.silhouetteScore.toFixed(2)}
                </p>
                <div className="space-y-1">
                  {cluster.characteristics.slice(0, 3).map((char) => (
                    <div key={char.attribute} className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">{char.attribute}</span>
                      <span className="font-medium">
                        {char.avgValue.toFixed(1)} ({(char.importance * 100).toFixed(0)}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
