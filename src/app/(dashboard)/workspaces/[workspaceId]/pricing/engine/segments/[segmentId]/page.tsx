"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  Layers,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Percent,
  BarChart3,
  Target,
  AlertTriangle,
  CheckCircle,
  Users,
  Package,
  MapPin,
  ShoppingCart,
} from "lucide-react";
import dynamic from "next/dynamic";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { priceSegments, priceRecommendations } from "@/features/pricing/data/engine-mock-data";

const ScatterChart = dynamic(
  () => import("recharts").then((mod) => mod.ScatterChart),
  { ssr: false }
);
const Scatter = dynamic(
  () => import("recharts").then((mod) => mod.Scatter),
  { ssr: false }
);
const BarChart = dynamic(
  () => import("recharts").then((mod) => mod.BarChart),
  { ssr: false }
);
const Bar = dynamic(
  () => import("recharts").then((mod) => mod.Bar),
  { ssr: false }
);
const XAxis = dynamic(
  () => import("recharts").then((mod) => mod.XAxis),
  { ssr: false }
);
const YAxis = dynamic(
  () => import("recharts").then((mod) => mod.YAxis),
  { ssr: false }
);
const CartesianGrid = dynamic(
  () => import("recharts").then((mod) => mod.CartesianGrid),
  { ssr: false }
);
const Tooltip = dynamic(
  () => import("recharts").then((mod) => mod.Tooltip),
  { ssr: false }
);
const Legend = dynamic(
  () => import("recharts").then((mod) => mod.Legend),
  { ssr: false }
);
const ResponsiveContainer = dynamic(
  () => import("recharts").then((mod) => mod.ResponsiveContainer),
  { ssr: false }
);
const ZAxis = dynamic(
  () => import("recharts").then((mod) => mod.ZAxis),
  { ssr: false }
);

export default function SegmentDetailPage() {
  const params = useParams();
  const workspaceId = useWorkspaceId();
  const segmentId = params.segmentId as string;

  const segment = priceSegments.find((s) => s.id === segmentId);

  if (!segment) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <AlertTriangle className="h-12 w-12 text-amber-500 mb-4" />
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Segment Not Found</h2>
        <p className="text-slate-500 mt-2">The requested segment could not be found.</p>
        <Link href={`/workspaces/${workspaceId}/pricing/engine/segments`}>
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Segments
          </Button>
        </Link>
      </div>
    );
  }

  const segmentRecommendations = priceRecommendations.filter(
    (r) => r.status === "pending"
  ).slice(0, 5);

  const getCompetitivePositionBadge = (position: string) => {
    switch (position) {
      case "leader":
        return <Badge className="bg-green-100 text-green-700">Market Leader</Badge>;
      case "parity":
        return <Badge className="bg-amber-100 text-amber-700">At Parity</Badge>;
      case "follower":
        return <Badge className="bg-red-100 text-red-700">Price Follower</Badge>;
      default:
        return <Badge variant="outline">{position}</Badge>;
    }
  };

  // Mock price distribution data
  const priceDistribution = [
    { range: "< 1000", count: 45 },
    { range: "1000-2000", count: 128 },
    { range: "2000-3000", count: 215 },
    { range: "3000-4000", count: 89 },
    { range: "4000-5000", count: 42 },
    { range: "> 5000", count: 18 },
  ];

  // Mock product scatter data
  const productScatter = Array.from({ length: 50 }, (_, i) => ({
    price: 1000 + Math.random() * 4000,
    margin: 15 + Math.random() * 25,
    volume: 100 + Math.random() * 500,
  }));

  // Mock channel breakdown
  const channelBreakdown = [
    { channel: "Modern Trade", revenue: 45, margin: 28 },
    { channel: "Traditional", revenue: 30, margin: 32 },
    { channel: "E-commerce", revenue: 15, margin: 22 },
    { channel: "Wholesale", revenue: 10, margin: 35 },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={`/workspaces/${workspaceId}/pricing/engine/segments`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {segment.name}
              </h1>
              {getCompetitivePositionBadge(segment.competitivePosition)}
            </div>
            <p className="text-slate-500 mt-1">
              {segment.productCount.toLocaleString()} products | {segment.skuCount.toLocaleString()} SKUs
            </p>
          </div>
        </div>
        <Button>
          <BarChart3 className="mr-2 h-4 w-4" />
          View Analysis
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <DollarSign className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">{segment.revenueShare}%</p>
                <p className="text-sm text-slate-500">Revenue Share</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                <Percent className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{segment.marginContribution}%</p>
                <p className="text-sm text-slate-500">Margin Contribution</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <TrendingDown className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-600">{segment.avgElasticity}</p>
                <p className="text-sm text-slate-500">Avg Elasticity</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                <Target className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">{segment.dynamicScore}</p>
                <p className="text-sm text-slate-500">Dynamic Score</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                <Package className="h-5 w-5 text-slate-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{segment.skuCount}</p>
                <p className="text-sm text-slate-500">Total SKUs</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Segment Criteria */}
      <Card>
        <CardHeader>
          <CardTitle>Segment Criteria</CardTitle>
          <CardDescription>Defining attributes for this segment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {segment.criteria.map((criterion, i) => {
              const icons: Record<string, React.ReactNode> = {
                product: <Package className="h-4 w-4" />,
                channel: <ShoppingCart className="h-4 w-4" />,
                economics: <DollarSign className="h-4 w-4" />,
                geography: <MapPin className="h-4 w-4" />,
                customer: <Users className="h-4 w-4" />,
              };
              return (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-lg border dark:border-slate-700"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                    {icons[criterion.type] || <Layers className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white text-sm capitalize">
                      {criterion.type}
                    </p>
                    <p className="text-xs text-slate-500">{criterion.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Price Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Price Distribution</CardTitle>
            <CardDescription>SKU count by price range (USD)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priceDistribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="range" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Product Scatter */}
        <Card>
          <CardHeader>
            <CardTitle>Price vs Margin Analysis</CardTitle>
            <CardDescription>Product positioning by price and margin</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="price"
                    name="Price"
                    type="number"
                    tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                  />
                  <YAxis dataKey="margin" name="Margin" unit="%" />
                  <ZAxis dataKey="volume" range={[20, 200]} />
                  <Tooltip
                    formatter={(value: number, name: string) => [
                      name === "Price" ? `${value.toLocaleString()} USD` : `${value.toFixed(1)}%`,
                      name,
                    ]}
                  />
                  <Scatter data={productScatter} fill="#8b5cf6" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Channel Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Channel Performance</CardTitle>
          <CardDescription>Revenue and margin breakdown by channel</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {channelBreakdown.map((channel) => (
              <div key={channel.channel} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    {channel.channel}
                  </span>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-slate-500">
                      Revenue: <span className="font-medium text-blue-600">{channel.revenue}%</span>
                    </span>
                    <span className="text-slate-500">
                      Margin: <span className="font-medium text-green-600">{channel.margin}%</span>
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Progress value={channel.revenue} className="flex-1 h-2" />
                  <Progress value={channel.margin} className="flex-1 h-2 [&>div]:bg-green-500" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Pending Recommendations */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Pending Recommendations</CardTitle>
            <CardDescription>Price recommendations awaiting review in this segment</CardDescription>
          </div>
          <Link href={`/workspaces/${workspaceId}/pricing/engine/recommendations`}>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {segmentRecommendations.map((rec) => (
              <div
                key={rec.id}
                className="flex items-center justify-between p-3 rounded-lg border dark:border-slate-700"
              >
                <div>
                  <p className="font-medium text-slate-900 dark:text-white text-sm">
                    {rec.productName}
                  </p>
                  <p className="text-xs text-slate-500">{rec.sku}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className={`font-semibold text-sm ${rec.priceChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {rec.priceChange >= 0 ? "+" : ""}{rec.priceChangePercent.toFixed(1)}%
                    </p>
                    <p className="text-xs text-slate-500">
                      {rec.currentPrice.toLocaleString()} → {rec.recommendedPrice.toLocaleString()}
                    </p>
                  </div>
                  <Badge
                    className={
                      rec.confidence === "high"
                        ? "bg-green-100 text-green-700"
                        : rec.confidence === "medium"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-red-100 text-red-700"
                    }
                  >
                    {rec.confidence}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
