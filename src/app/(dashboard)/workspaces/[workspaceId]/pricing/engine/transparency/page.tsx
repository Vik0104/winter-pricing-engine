"use client";

import React, { useState } from "react";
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import {
  Eye,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Target,
  History,
  Users,
  Sliders,
  ArrowRight,
} from "lucide-react";

import { priceRecommendations, pricingRules, priceSegments } from "@/features/pricing/data/engine-mock-data";

// Dynamic chart imports
const WaterfallChart = dynamic(
  () => import("recharts").then((mod) => {
    const { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ReferenceLine } = mod;

    return function Chart({ data }: { data: { name: string; value: number; fill: string }[] }) {
      return (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis
              dataKey="name"
              tick={{ fill: "#64748b", fontSize: 10 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis
              tick={{ fill: "#64748b", fontSize: 11 }}
              tickFormatter={(value) => `${value >= 0 ? "+" : ""}${value}`}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-lg border dark:border-slate-700">
                      <p className="font-semibold text-slate-900 dark:text-white">{data.name}</p>
                      <p className={`text-sm ${data.value >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {data.value >= 0 ? "+" : ""}{data.value}%
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <ReferenceLine y={0} stroke="#94a3b8" />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      );
    };
  }),
  { ssr: false, loading: () => <div className="h-[300px] animate-pulse bg-slate-100 dark:bg-slate-800 rounded-lg" /> }
);

const HistoricalChart = dynamic(
  () => import("recharts").then((mod) => {
    const { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } = mod;

    return function Chart({ data }: { data: { period: string; price: number; volume: number; margin: number }[] }) {
      return (
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="period" tick={{ fill: "#64748b", fontSize: 11 }} />
            <YAxis yAxisId="left" tick={{ fill: "#64748b", fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fill: "#64748b", fontSize: 11 }} />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="price" stroke="#3b82f6" name="Price (USD)" strokeWidth={2} />
            <Line yAxisId="right" type="monotone" dataKey="margin" stroke="#22c55e" name="Margin (%)" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      );
    };
  }),
  { ssr: false, loading: () => <div className="h-[250px] animate-pulse bg-slate-100 dark:bg-slate-800 rounded-lg" /> }
);

export default function TransparencyPage() {
  const [selectedRecId, setSelectedRecId] = useState(priceRecommendations[0].id);

  const selectedRec = priceRecommendations.find((r) => r.id === selectedRecId) || priceRecommendations[0];
  const selectedSegment = priceSegments.find((s) => s.id === selectedRec.segmentId);
  const appliedRules = pricingRules.filter((r) => selectedRec.rulesApplied.includes(r.id));

  // Prepare waterfall data
  const waterfallData = [
    { name: "Base Price", value: 0, fill: "#94a3b8" },
    ...selectedRec.drivers.map((driver) => ({
      name: driver.factor,
      value: driver.direction === "increase" ? driver.contribution / 10 : -driver.contribution / 10,
      fill: driver.direction === "increase" ? "#22c55e" : "#ef4444",
    })),
    { name: "Final Change", value: selectedRec.priceChangePercent, fill: "#3b82f6" },
  ];

  const formatCurrency = (value: number) => {
    return value.toLocaleString("en-US");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Price Recommendation Transparency
          </h1>
          <p className="mt-1 text-slate-500">
            Understand how price recommendations are calculated with full transparency
          </p>
        </div>
        <Select value={selectedRecId} onValueChange={setSelectedRecId}>
          <SelectTrigger className="w-[300px]">
            <SelectValue placeholder="Select a product" />
          </SelectTrigger>
          <SelectContent>
            {priceRecommendations.map((rec) => (
              <SelectItem key={rec.id} value={rec.id}>
                {rec.productName} ({rec.sku})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Recommendation Summary */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>{selectedRec.productName}</CardTitle>
              <CardDescription>
                {selectedRec.sku} | {selectedRec.channel} | {selectedRec.region}
              </CardDescription>
            </div>
            <Badge
              className={
                selectedRec.confidence === "high"
                  ? "bg-green-100 text-green-700"
                  : selectedRec.confidence === "medium"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-red-100 text-red-700"
              }
            >
              {selectedRec.confidence} confidence
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
              <p className="text-sm text-slate-500 mb-1">Current Price</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {formatCurrency(selectedRec.currentPrice)} USD
              </p>
            </div>
            <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
              <p className="text-sm text-slate-500 mb-1">Recommended Price</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatCurrency(selectedRec.recommendedPrice)} USD
              </p>
            </div>
            <div className={`text-center p-4 rounded-lg ${selectedRec.priceChange >= 0 ? "bg-green-50 dark:bg-green-900/20" : "bg-red-50 dark:bg-red-900/20"}`}>
              <p className="text-sm text-slate-500 mb-1">Price Change</p>
              <div className="flex items-center justify-center gap-1">
                {selectedRec.priceChange >= 0 ? (
                  <TrendingUp className="h-5 w-5 text-green-600" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-red-600" />
                )}
                <p className={`text-2xl font-bold ${selectedRec.priceChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {selectedRec.priceChange >= 0 ? "+" : ""}{selectedRec.priceChangePercent.toFixed(1)}%
                </p>
              </div>
            </div>
            <div className="text-center p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20">
              <p className="text-sm text-slate-500 mb-1">Projected Margin</p>
              <p className="text-2xl font-bold text-purple-600">
                {selectedRec.projectedMargin.toFixed(1)}%
              </p>
              <p className="text-xs text-slate-500">
                vs {selectedRec.currentMargin.toFixed(1)}% current
              </p>
            </div>
          </div>

          {selectedRec.flagAlerts.length > 0 && (
            <div className="mt-4 p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                <span className="font-medium text-orange-700 dark:text-orange-400">Flag Alerts</span>
              </div>
              <ul className="mt-2 space-y-1">
                {selectedRec.flagAlerts.map((alert, i) => (
                  <li key={i} className="text-sm text-orange-600 dark:text-orange-400 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-orange-500" />
                    {alert}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Three Column Layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Price Drivers */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Price Drivers Analysis
            </CardTitle>
            <CardDescription>
              Contribution of each factor to the price recommendation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <WaterfallChart data={waterfallData} />
            <div className="mt-4 space-y-2">
              {selectedRec.drivers.map((driver) => (
                <div
                  key={driver.factor}
                  className="flex items-center justify-between p-3 rounded-lg border dark:border-slate-700"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-8 w-8 rounded-full flex items-center justify-center ${
                        driver.direction === "increase"
                          ? "bg-green-100 dark:bg-green-900/30"
                          : driver.direction === "decrease"
                          ? "bg-red-100 dark:bg-red-900/30"
                          : "bg-slate-100 dark:bg-slate-800"
                      }`}
                    >
                      {driver.direction === "increase" ? (
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      ) : driver.direction === "decrease" ? (
                        <TrendingDown className="h-4 w-4 text-red-600" />
                      ) : (
                        <ArrowRight className="h-4 w-4 text-slate-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{driver.factor}</p>
                      <p className="text-sm text-slate-500">{driver.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900 dark:text-white">{driver.contribution}%</p>
                    <Progress value={driver.contribution} className="w-20 h-2 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Segment Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Segment Context
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedSegment && (
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {selectedSegment.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{selectedSegment.description}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Revenue Share</span>
                    <span className="font-medium">{selectedSegment.revenueShare}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Margin Contribution</span>
                    <span className="font-medium">{selectedSegment.marginContribution}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Avg Elasticity</span>
                    <span className="font-medium">{selectedSegment.avgElasticity.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Competitive Position</span>
                    <Badge
                      variant="outline"
                      className={
                        selectedSegment.competitivePosition === "leader"
                          ? "text-green-600 border-green-300"
                          : selectedSegment.competitivePosition === "parity"
                          ? "text-amber-600 border-amber-300"
                          : "text-red-600 border-red-300"
                      }
                    >
                      {selectedSegment.competitivePosition}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Dynamic Score</span>
                    <span className="font-medium">{selectedSegment.dynamicScore}/100</span>
                  </div>
                </div>
                <div className="pt-2 border-t dark:border-slate-700">
                  <p className="text-xs text-slate-500 mb-2">Criteria</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedSegment.criteria.map((c) => (
                      <Badge key={c} variant="outline" className="text-xs">
                        {c.replace("_", " ")}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Rules Applied */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sliders className="h-5 w-5" />
            Rules Applied
          </CardTitle>
          <CardDescription>
            Pricing rules that influenced this recommendation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {appliedRules.map((rule) => (
              <AccordionItem key={rule.id} value={rule.id}>
                <AccordionTrigger>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>{rule.name}</span>
                    <Badge
                      className={
                        rule.type.includes("margin")
                          ? "bg-red-100 text-red-700"
                          : rule.type === "competitive_index"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-purple-100 text-purple-700"
                      }
                    >
                      {rule.type.replace(/_/g, " ")}
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 pt-2">
                    <p className="text-sm text-slate-600 dark:text-slate-400">{rule.description}</p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-2">Conditions</p>
                        <div className="space-y-1">
                          {rule.conditions.map((cond, i) => (
                            <div key={i} className="text-sm p-2 rounded bg-slate-50 dark:bg-slate-800 font-mono">
                              {cond.field} {cond.operator} {JSON.stringify(cond.value)}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-2">Actions</p>
                        <div className="space-y-1">
                          {rule.actions.map((action, i) => (
                            <div key={i} className="text-sm p-2 rounded bg-slate-50 dark:bg-slate-800">
                              <span className="font-medium capitalize">{action.type.replace(/_/g, " ")}</span>: {action.value}
                              {action.constraints && (
                                <span className="text-xs text-slate-500 block mt-1">
                                  Constraints: {JSON.stringify(action.constraints)}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* Historical Context & Competitor Analysis */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Historical Context */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5" />
              Historical Context
            </CardTitle>
            <CardDescription>Price and margin trends over recent periods</CardDescription>
          </CardHeader>
          <CardContent>
            <HistoricalChart data={selectedRec.historicalContext} />
            <div className="mt-4 space-y-2">
              {selectedRec.historicalContext.map((period) => (
                <div key={period.period} className="flex items-center justify-between text-sm p-2 rounded border dark:border-slate-700">
                  <span className="text-slate-600 dark:text-slate-400">{period.period}</span>
                  <div className="flex items-center gap-4">
                    <span>{formatCurrency(period.price)} USD</span>
                    <span className="text-slate-500">{period.volume.toLocaleString()} units</span>
                    <span className="font-medium">{period.margin.toFixed(1)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Competitor Context */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Competitor Context
            </CardTitle>
            <CardDescription>Price positioning vs key competitors</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {selectedRec.competitorContext.map((comp) => (
                <div key={comp.competitorName} className="p-4 rounded-lg border dark:border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-900 dark:text-white">{comp.competitorName}</span>
                    <span className="font-mono">{formatCurrency(comp.competitorPrice)} USD</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-500">Price Index:</span>
                    <Progress value={comp.priceIndex} className="flex-1 h-2" />
                    <span
                      className={`text-sm font-medium ${
                        comp.priceIndex < 100 ? "text-green-600" : comp.priceIndex > 105 ? "text-red-600" : "text-slate-600"
                      }`}
                    >
                      {comp.priceIndex}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    {comp.priceIndex < 100
                      ? `Our recommended price is ${100 - comp.priceIndex}% below competitor`
                      : comp.priceIndex > 100
                      ? `Our recommended price is ${comp.priceIndex - 100}% above competitor`
                      : "Price parity with competitor"}
                  </p>
                </div>
              ))}
            </div>

            {/* Impact Summary */}
            <div className="mt-6 p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
              <p className="text-sm font-medium text-slate-900 dark:text-white mb-3">Projected Impact</p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className={`text-lg font-bold ${selectedRec.volumeImpact >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {selectedRec.volumeImpact >= 0 ? "+" : ""}{selectedRec.volumeImpact.toFixed(1)}%
                  </p>
                  <p className="text-xs text-slate-500">Volume</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-blue-600">
                    +{(selectedRec.revenueImpact / 1000000).toFixed(0)}M
                  </p>
                  <p className="text-xs text-slate-500">Revenue (USD)</p>
                </div>
                <div>
                  <p className={`text-lg font-bold ${selectedRec.marginChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {selectedRec.marginChange >= 0 ? "+" : ""}{selectedRec.marginChange.toFixed(1)}%
                  </p>
                  <p className="text-xs text-slate-500">Margin</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
