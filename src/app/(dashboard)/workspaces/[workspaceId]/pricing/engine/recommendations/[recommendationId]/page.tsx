"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  BarChart3,
  Lightbulb,
  FileText,
  ChevronRight,
  Send,
} from "lucide-react";
import dynamic from "next/dynamic";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { priceRecommendations } from "@/features/pricing/data/engine-mock-data";

const BarChart = dynamic(
  () => import("recharts").then((mod) => mod.BarChart),
  { ssr: false }
);
const Bar = dynamic(
  () => import("recharts").then((mod) => mod.Bar),
  { ssr: false }
);
const LineChart = dynamic(
  () => import("recharts").then((mod) => mod.LineChart),
  { ssr: false }
);
const Line = dynamic(
  () => import("recharts").then((mod) => mod.Line),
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
const ResponsiveContainer = dynamic(
  () => import("recharts").then((mod) => mod.ResponsiveContainer),
  { ssr: false }
);
const ReferenceLine = dynamic(
  () => import("recharts").then((mod) => mod.ReferenceLine),
  { ssr: false }
);

export default function RecommendationDetailPage() {
  const params = useParams();
  const workspaceId = useWorkspaceId();
  const recommendationId = params.recommendationId as string;

  const recommendation = priceRecommendations.find((r) => r.id === recommendationId);

  if (!recommendation) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <AlertTriangle className="h-12 w-12 text-amber-500 mb-4" />
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Recommendation Not Found</h2>
        <p className="text-slate-500 mt-2">The requested recommendation could not be found.</p>
        <Link href={`/workspaces/${workspaceId}/pricing/engine/recommendations`}>
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Recommendations
          </Button>
        </Link>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-amber-100 text-amber-700">Pending Review</Badge>;
      case "approved":
        return <Badge className="bg-green-100 text-green-700">Approved</Badge>;
      case "rejected":
        return <Badge className="bg-red-100 text-red-700">Rejected</Badge>;
      case "published":
        return <Badge className="bg-blue-100 text-blue-700">Published</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getConfidenceBadge = (confidence: string) => {
    switch (confidence) {
      case "high":
        return <Badge className="bg-green-100 text-green-700">High Confidence</Badge>;
      case "medium":
        return <Badge className="bg-amber-100 text-amber-700">Medium Confidence</Badge>;
      case "low":
        return <Badge className="bg-red-100 text-red-700">Low Confidence</Badge>;
      default:
        return null;
    }
  };

  // Transform drivers data for waterfall chart
  const driversData = recommendation.drivers.map((driver) => ({
    name: driver.factor,
    value: driver.impact,
    fill: driver.impact >= 0 ? "#22c55e" : "#ef4444",
  }));

  // Mock historical price data
  const historicalData = [
    { month: "Aug", price: 2200, competitor: 2350 },
    { month: "Sep", price: 2300, competitor: 2400 },
    { month: "Oct", price: 2350, competitor: 2380 },
    { month: "Nov", price: 2400, competitor: 2420 },
    { month: "Dec", price: 2450, competitor: 2500 },
    { month: "Jan", price: 2500, competitor: 2550 },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={`/workspaces/${workspaceId}/pricing/engine/recommendations`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {recommendation.productName}
              </h1>
              {getStatusBadge(recommendation.status)}
              {getConfidenceBadge(recommendation.confidence)}
            </div>
            <p className="text-slate-500 mt-1">
              {recommendation.sku} | {recommendation.channel} | {recommendation.region}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {recommendation.status === "pending" && (
            <>
              <Button variant="outline">
                <XCircle className="mr-2 h-4 w-4" />
                Reject
              </Button>
              <Button>
                <CheckCircle className="mr-2 h-4 w-4" />
                Approve
              </Button>
            </>
          )}
          {recommendation.status === "approved" && (
            <Button>
              <Send className="mr-2 h-4 w-4" />
              Submit to Workflow
            </Button>
          )}
        </div>
      </div>

      {/* Flag Alerts */}
      {recommendation.flagAlerts && recommendation.flagAlerts.length > 0 && (
        <div className="space-y-2">
          {recommendation.flagAlerts.map((alert, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 p-3 rounded-lg border ${
                alert.severity === "high"
                  ? "bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800"
                  : alert.severity === "medium"
                  ? "bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800"
                  : "bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800"
              }`}
            >
              <AlertTriangle
                className={`h-5 w-5 ${
                  alert.severity === "high"
                    ? "text-red-600"
                    : alert.severity === "medium"
                    ? "text-amber-600"
                    : "text-blue-600"
                }`}
              />
              <div className="flex-1">
                <p className="font-medium text-slate-900 dark:text-white text-sm">
                  {alert.type.replace(/_/g, " ").charAt(0).toUpperCase() + alert.type.replace(/_/g, " ").slice(1)}
                </p>
                <p className="text-sm text-slate-600">{alert.message}</p>
              </div>
              <Badge
                variant="outline"
                className={
                  alert.severity === "high"
                    ? "border-red-300 text-red-600"
                    : alert.severity === "medium"
                    ? "border-amber-300 text-amber-600"
                    : "border-blue-300 text-blue-600"
                }
              >
                {alert.severity}
              </Badge>
            </div>
          ))}
        </div>
      )}

      {/* Price Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                <DollarSign className="h-5 w-5 text-slate-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{recommendation.currentPrice.toLocaleString()}</p>
                <p className="text-sm text-slate-500">Current Price (USD)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-green-200 dark:border-green-800">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                <Lightbulb className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {recommendation.recommendedPrice.toLocaleString()}
                </p>
                <p className="text-sm text-slate-500">Recommended Price (USD)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  recommendation.priceChange >= 0
                    ? "bg-green-100 dark:bg-green-900/30"
                    : "bg-red-100 dark:bg-red-900/30"
                }`}
              >
                {recommendation.priceChange >= 0 ? (
                  <TrendingUp className="h-5 w-5 text-green-600" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-red-600" />
                )}
              </div>
              <div>
                <p
                  className={`text-2xl font-bold ${
                    recommendation.priceChange >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {recommendation.priceChange >= 0 ? "+" : ""}
                  {recommendation.priceChangePercent.toFixed(1)}%
                </p>
                <p className="text-sm text-slate-500">Price Change</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <Target className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-600">
                  {recommendation.confidence === "high"
                    ? "92%"
                    : recommendation.confidence === "medium"
                    ? "75%"
                    : "58%"}
                </p>
                <p className="text-sm text-slate-500">Confidence Score</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Price Drivers Waterfall */}
        <Card>
          <CardHeader>
            <CardTitle>Price Change Drivers</CardTitle>
            <CardDescription>Factors contributing to the recommended price change</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={driversData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" tickFormatter={(value) => `${value}%`} />
                  <YAxis dataKey="name" type="category" width={120} />
                  <Tooltip formatter={(value: number) => [`${value.toFixed(1)}%`, "Impact"]} />
                  <ReferenceLine x={0} stroke="#64748b" />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Historical Price Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Historical Price Trend</CardTitle>
            <CardDescription>Price history vs competitor benchmark</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={["dataMin - 100", "dataMax + 100"]} />
                  <Tooltip formatter={(value: number) => [`${value.toLocaleString()} USD`, ""]} />
                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    name="Our Price"
                  />
                  <Line
                    type="monotone"
                    dataKey="competitor"
                    stroke="#ef4444"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Competitor Avg"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rules Applied */}
      <Card>
        <CardHeader>
          <CardTitle>Rules Applied</CardTitle>
          <CardDescription>Pricing rules that contributed to this recommendation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommendation.rulesApplied.map((ruleId) => (
              <div
                key={ruleId}
                className="flex items-start gap-3 p-3 rounded-lg border dark:border-slate-700"
              >
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white text-sm">
                    {ruleId.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Applied with high priority
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Context */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Segment Information */}
        <Card>
          <CardHeader>
            <CardTitle>Segment Context</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Segment</span>
                <Badge variant="outline">Premium Urban</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Price Elasticity</span>
                <span className="font-medium">-1.2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Competitive Position</span>
                <Badge className="bg-green-100 text-green-700">Leader</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Revenue Share</span>
                <span className="font-medium">18.5%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expected Impact */}
        <Card>
          <CardHeader>
            <CardTitle>Expected Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Revenue Impact</span>
                <span className="font-medium text-green-600">+125M USD</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Margin Impact</span>
                <span className="font-medium text-green-600">+2.1%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Volume Impact</span>
                <span className="font-medium text-amber-600">-1.5%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Net Profit Impact</span>
                <span className="font-medium text-green-600">+85M USD</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Link href={`/workspaces/${workspaceId}/pricing/engine/transparency`}>
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  View Full Transparency
                </Button>
              </Link>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Export Analysis
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Clock className="mr-2 h-4 w-4" />
                View History
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
