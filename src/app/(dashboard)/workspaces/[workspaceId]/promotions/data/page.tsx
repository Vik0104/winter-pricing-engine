"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  Database,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Upload,
  Download,
  FileCheck,
  Clock,
  Zap,
  Shield,
  Activity,
} from "lucide-react";

import {
  promoDataSources,
  dataValidationRules,
  promoSummaryStats,
} from "@/features/promotions/data/mock-data";

// Data quality trend
const dataQualityTrend = [
  { date: "Week 1", score: 78, records: 2.1 },
  { date: "Week 2", score: 82, records: 2.3 },
  { date: "Week 3", score: 79, records: 2.2 },
  { date: "Week 4", score: 85, records: 2.4 },
  { date: "Week 5", score: 84, records: 2.3 },
  { date: "Week 6", score: 87, records: 2.5 },
];

// Source type distribution
const sourceTypeData = [
  { name: "POS", value: 45, color: "#3B82F6" },
  { name: "Syndicated", value: 25, color: "#10B981" },
  { name: "Internal", value: 20, color: "#F59E0B" },
  { name: "External", value: 10, color: "#8B5CF6" },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "VALID":
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          <CheckCircle2 className="mr-1 h-3 w-3" /> Valid
        </Badge>
      );
    case "WARNING":
      return (
        <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
          <AlertTriangle className="mr-1 h-3 w-3" /> Warning
        </Badge>
      );
    case "ERROR":
      return (
        <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
          <XCircle className="mr-1 h-3 w-3" /> Error
        </Badge>
      );
    default:
      return (
        <Badge variant="secondary">
          <Clock className="mr-1 h-3 w-3" /> Pending
        </Badge>
      );
  }
};

export default function DataCollectionPage() {
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const { dataQuality } = promoSummaryStats;

  const totalRecords = promoDataSources.reduce((sum, s) => sum + s.recordCount, 0);
  const totalErrors = promoDataSources.reduce((sum, s) => sum + s.validationErrors, 0);
  const avgCoverage =
    promoDataSources.reduce((sum, s) => sum + s.coverage, 0) / promoDataSources.length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Data Collection & Cleansing
          </h1>
          <p className="mt-1 text-slate-500">
            Collect, cleanse, and validate promotional data for analysis
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh All
          </Button>
          <Button variant="outline" size="sm">
            <Upload className="mr-2 h-4 w-4" />
            Import Data
          </Button>
          <Button size="sm">
            <Zap className="mr-2 h-4 w-4" />
            Run Validation
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Data Quality Score"
          value={dataQuality.overallScore.toString()}
          unit="%"
          change={5}
          changeLabel="vs last week"
          trend="up"
          trendPositive={true}
          icon={Shield}
        />
        <KPICard
          title="Total Records"
          value={(totalRecords / 1000000).toFixed(1)}
          unit="M"
          icon={Database}
        />
        <KPICard
          title="Validation Errors"
          value={totalErrors.toString()}
          change={-12}
          changeLabel="vs last week"
          trend="down"
          trendPositive={true}
          icon={AlertTriangle}
        />
        <KPICard
          title="Avg Data Coverage"
          value={avgCoverage.toFixed(1)}
          unit="%"
          icon={Activity}
        />
      </div>

      {/* Tabs for different views */}
      <Tabs defaultValue="sources" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sources">Data Sources</TabsTrigger>
          <TabsTrigger value="validation">Validation Rules</TabsTrigger>
          <TabsTrigger value="quality">Quality Trends</TabsTrigger>
        </TabsList>

        {/* Data Sources Tab */}
        <TabsContent value="sources" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Sources List */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Connected Data Sources</CardTitle>
                  <CardDescription>
                    All data feeds connected to the Promotion Advisor
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {promoDataSources.map((source) => (
                      <div
                        key={source.id}
                        className={`rounded-lg border p-4 transition-colors cursor-pointer ${
                          selectedSource === source.id
                            ? "border-blue-500 bg-blue-50/50 dark:bg-blue-900/20"
                            : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                        }`}
                        onClick={() => setSelectedSource(source.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                                source.status === "VALID"
                                  ? "bg-green-100 text-green-600"
                                  : source.status === "WARNING"
                                  ? "bg-amber-100 text-amber-600"
                                  : "bg-red-100 text-red-600"
                              }`}
                            >
                              <Database className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium text-slate-900 dark:text-white">
                                {source.name}
                              </h4>
                              <p className="text-sm text-slate-500">
                                {source.type} • {(source.recordCount / 1000).toFixed(0)}K records
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm font-medium">{source.coverage}%</p>
                              <p className="text-xs text-slate-500">Coverage</p>
                            </div>
                            {getStatusBadge(source.status)}
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-slate-500">Data Freshness</span>
                            <span className="text-slate-500">
                              Last updated: {new Date(source.lastUpdated).toLocaleDateString()}
                            </span>
                          </div>
                          <Progress value={source.coverage} className="h-1.5" />
                        </div>
                        {source.validationErrors > 0 && (
                          <div className="mt-2 flex items-center gap-1 text-xs text-amber-600">
                            <AlertTriangle className="h-3 w-3" />
                            {source.validationErrors} validation errors found
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Source Type Distribution */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Source Distribution</CardTitle>
                  <CardDescription>Data volume by source type</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={sourceTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {sourceTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="rounded-lg border bg-white p-2 shadow-lg text-sm">
                                <p className="font-medium">{payload[0].name}</p>
                                <p className="text-slate-500">{payload[0].value}% of data</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {sourceTypeData.map((type) => (
                      <div key={type.name} className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded"
                          style={{ backgroundColor: type.color }}
                        />
                        <span className="text-xs text-slate-600">{type.name}</span>
                        <span className="text-xs font-medium ml-auto">{type.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Upload className="mr-2 h-4 w-4" />
                    Import POS Data
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Sync Syndicated Feed
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export Error Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <FileCheck className="mr-2 h-4 w-4" />
                    Run Data Audit
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Validation Rules Tab */}
        <TabsContent value="validation" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Validation Rules</CardTitle>
                  <CardDescription>
                    Rules applied to ensure data quality and consistency
                  </CardDescription>
                </div>
                <Button size="sm">
                  <FileCheck className="mr-2 h-4 w-4" />
                  Add Rule
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b dark:border-slate-700">
                      <th className="pb-3 text-left text-sm font-medium text-slate-500">Rule Name</th>
                      <th className="pb-3 text-left text-sm font-medium text-slate-500">Field</th>
                      <th className="pb-3 text-left text-sm font-medium text-slate-500">Type</th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">Threshold</th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">Errors</th>
                      <th className="pb-3 text-center text-sm font-medium text-slate-500">Status</th>
                      <th className="pb-3 text-right text-sm font-medium text-slate-500">Last Checked</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataValidationRules.map((rule) => (
                      <tr key={rule.id} className="border-b dark:border-slate-700 last:border-0">
                        <td className="py-3">
                          <span className="font-medium text-slate-900 dark:text-white">
                            {rule.name}
                          </span>
                        </td>
                        <td className="py-3">
                          <code className="rounded bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-800">
                            {rule.field}
                          </code>
                        </td>
                        <td className="py-3">
                          <Badge variant="outline" className="capitalize">
                            {rule.ruleType}
                          </Badge>
                        </td>
                        <td className="py-3 text-center text-slate-600 dark:text-slate-400">
                          {rule.threshold ? `${rule.threshold}%` : "-"}
                        </td>
                        <td className="py-3 text-center">
                          <span
                            className={`font-medium ${
                              rule.errorCount === 0
                                ? "text-green-600"
                                : rule.errorCount < 100
                                ? "text-amber-600"
                                : "text-red-600"
                            }`}
                          >
                            {rule.errorCount}
                          </span>
                        </td>
                        <td className="py-3 text-center">{getStatusBadge(rule.status)}</td>
                        <td className="py-3 text-right text-sm text-slate-500">
                          {new Date(rule.lastChecked).toLocaleTimeString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Quality Trends Tab */}
        <TabsContent value="quality" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Data Quality Score Trend</CardTitle>
                <CardDescription>Weekly quality score and record volume</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={dataQualityTrend}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      dataKey="date"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                    />
                    <YAxis
                      yAxisId="left"
                      domain={[70, 100]}
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      tickFormatter={(v) => `${v}M`}
                    />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                              <p className="font-semibold">{label}</p>
                              <div className="mt-2 space-y-1 text-sm">
                                <p className="text-blue-600">Score: {payload[0]?.value}%</p>
                                <p className="text-green-600">Records: {payload[1]?.value}M</p>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="score"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      dot={{ fill: "#3B82F6" }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="records"
                      stroke="#10B981"
                      strokeWidth={2}
                      dot={{ fill: "#10B981" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Error Distribution by Rule Type</CardTitle>
                <CardDescription>Validation errors by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={[
                      { type: "Required", errors: 23, color: "#3B82F6" },
                      { type: "Range", errors: 158, color: "#10B981" },
                      { type: "Format", errors: 45, color: "#F59E0B" },
                      { type: "Consistency", errors: 890, color: "#EF4444" },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      dataKey="type"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                    />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-slate-800">
                              <p className="font-semibold">{label} Validation</p>
                              <p className="text-sm text-slate-500">
                                {payload[0]?.value} errors
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="errors" radius={[4, 4, 0, 0]}>
                      {[
                        { type: "Required", errors: 23, color: "#3B82F6" },
                        { type: "Range", errors: 158, color: "#10B981" },
                        { type: "Format", errors: 45, color: "#F59E0B" },
                        { type: "Consistency", errors: 890, color: "#EF4444" },
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Data Quality Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Data Quality Recommendations</CardTitle>
              <CardDescription>
                Actions to improve data quality based on validation results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-900/20">
                  <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-red-900 dark:text-red-100">
                      High Priority: Fix Store ID Inconsistencies
                    </h4>
                    <p className="mt-1 text-sm text-red-700 dark:text-red-300">
                      890 records have unrecognized store IDs. Map these to your master store list or contact the data provider.
                    </p>
                    <Button size="sm" variant="outline" className="mt-2">
                      View Affected Records
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-900/20">
                  <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-amber-900 dark:text-amber-100">
                      Medium Priority: Review Extreme Discount Values
                    </h4>
                    <p className="mt-1 text-sm text-amber-700 dark:text-amber-300">
                      156 records show discounts above 50%. Verify if these are data entry errors or legitimate deep discounts.
                    </p>
                    <Button size="sm" variant="outline" className="mt-2">
                      Review Discounts
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-900/20">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-green-900 dark:text-green-100">
                      Low Priority: Standardize Date Formats
                    </h4>
                    <p className="mt-1 text-sm text-green-700 dark:text-green-300">
                      23 records have non-standard date formats. These can be auto-corrected with the data transformation tool.
                    </p>
                    <Button size="sm" variant="outline" className="mt-2">
                      Auto-Fix Dates
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
