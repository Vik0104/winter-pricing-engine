"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  ClipboardList,
  Tag,
  ShoppingCart,
  Workflow,
  Plus,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
  ArrowRight,
  FileText,
  Send,
  Users,
  Calendar,
  Edit,
  Eye,
  Trash2,
} from "lucide-react";

import {
  promoCalendarEvents,
  retailerAgreements,
} from "@/features/promotions/data/mock-data";

// Workflow steps
const workflowSteps = [
  { id: 1, name: "Draft", status: "completed", count: 12 },
  { id: 2, name: "Review", status: "completed", count: 5 },
  { id: 3, name: "Finance Approval", status: "active", count: 3 },
  { id: 4, name: "Retailer Confirmation", status: "pending", count: 0 },
  { id: 5, name: "Published", status: "pending", count: 0 },
];

// Pending approvals
const pendingApprovals = [
  {
    id: "PA001",
    promoName: "Spring Cleaning Bundle",
    retailer: "Kroger",
    submittedBy: "Sarah Johnson",
    submittedAt: "2024-01-10",
    budget: 95000,
    expectedROI: 2.1,
    currentStep: "Finance Approval",
    daysInQueue: 2,
  },
  {
    id: "PA002",
    promoName: "Easter Basket Promo",
    retailer: "Walmart",
    submittedBy: "Michael Chen",
    submittedAt: "2024-01-09",
    budget: 110000,
    expectedROI: 2.8,
    currentStep: "Finance Approval",
    daysInQueue: 3,
  },
  {
    id: "PA003",
    promoName: "Memorial Day TPR",
    retailer: "Target",
    submittedBy: "Emily Davis",
    submittedAt: "2024-01-08",
    budget: 85000,
    expectedROI: 2.5,
    currentStep: "Finance Approval",
    daysInQueue: 4,
  },
];

// Promo templates
const promoTemplates = [
  { id: "T001", name: "Standard TPR", type: "TPR", avgROI: 2.2, usage: 45 },
  { id: "T002", name: "BOGO Campaign", type: "BOGO", avgROI: 2.6, usage: 28 },
  { id: "T003", name: "Display + Feature", type: "DISPLAY", avgROI: 3.1, usage: 18 },
  { id: "T004", name: "Loyalty Double Points", type: "LOYALTY", avgROI: 2.8, usage: 12 },
];

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function PlanPromotionsPage() {
  const [selectedTab, setSelectedTab] = useState("create");

  const draftPromos = promoCalendarEvents.filter((e) => e.status === "DRAFT");
  const pendingPromos = promoCalendarEvents.filter(
    (e) => e.status === "PENDING_APPROVAL"
  );
  const approvedPromos = promoCalendarEvents.filter(
    (e) => e.status === "APPROVED"
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Plan Promotions
          </h1>
          <p className="mt-1 text-slate-500">
            Build optimal promotional plans and manage retailer agreements
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <FileText className="mr-2 h-4 w-4" />
            View Templates
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Create Promotion
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Draft Promotions"
          value={draftPromos.length.toString()}
          icon={Edit}
        />
        <KPICard
          title="Pending Approval"
          value={pendingPromos.length.toString()}
          change={pendingApprovals.length}
          changeLabel="in queue"
          trend="up"
          trendPositive={false}
          icon={Clock}
        />
        <KPICard
          title="Approved & Ready"
          value={approvedPromos.length.toString()}
          icon={CheckCircle2}
        />
        <KPICard
          title="Active Agreements"
          value={retailerAgreements.filter((a) => a.status === "active").length.toString()}
          icon={ShoppingCart}
        />
      </div>

      {/* Workflow Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Promotion Workflow Pipeline</CardTitle>
          <CardDescription>
            Track promotions through the approval process
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            {workflowSteps.map((step, idx) => {
              const isCompleted = step.status === "completed";
              const isActive = step.status === "active";

              return (
                <React.Fragment key={step.id}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 ${
                        isCompleted
                          ? "border-green-500 bg-green-100 text-green-600"
                          : isActive
                          ? "border-blue-500 bg-blue-100 text-blue-600"
                          : "border-slate-300 bg-slate-100 text-slate-400"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-6 w-6" />
                      ) : (
                        <span className="text-lg font-bold">{step.count}</span>
                      )}
                    </div>
                    <p
                      className={`mt-2 text-sm font-medium ${
                        isCompleted || isActive
                          ? "text-slate-900 dark:text-white"
                          : "text-slate-400"
                      }`}
                    >
                      {step.name}
                    </p>
                    {step.count > 0 && !isCompleted && (
                      <Badge variant="secondary" className="mt-1">
                        {step.count} promos
                      </Badge>
                    )}
                  </div>
                  {idx < workflowSteps.length - 1 && (
                    <div
                      className={`h-1 flex-1 mx-2 rounded ${
                        isCompleted ? "bg-green-500" : "bg-slate-200"
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="create" className="space-y-4">
        <TabsList>
          <TabsTrigger value="create">Create Promotion</TabsTrigger>
          <TabsTrigger value="agreements">Retailer Agreements</TabsTrigger>
          <TabsTrigger value="workflow">Approval Workflow</TabsTrigger>
        </TabsList>

        {/* Create Promotion Tab */}
        <TabsContent value="create" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Quick Start Templates */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Promotion Templates</CardTitle>
                <CardDescription>
                  Start with a proven template or create from scratch
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  {promoTemplates.map((template) => (
                    <div
                      key={template.id}
                      className="rounded-lg border p-4 hover:border-blue-500 hover:bg-blue-50/50 cursor-pointer transition-colors dark:hover:bg-blue-900/20"
                    >
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{template.type}</Badge>
                        <span className="text-sm text-slate-500">
                          {template.usage} uses
                        </span>
                      </div>
                      <h4 className="mt-2 font-medium text-slate-900 dark:text-white">
                        {template.name}
                      </h4>
                      <div className="mt-2 flex items-center justify-between text-sm">
                        <span className="text-slate-500">Avg ROI</span>
                        <span className="font-medium text-green-600">
                          {template.avgROI}x
                        </span>
                      </div>
                      <Button variant="outline" size="sm" className="w-full mt-3">
                        Use Template
                      </Button>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-center">
                  <Button variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Custom Promotion
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Drafts */}
            <Card>
              <CardHeader>
                <CardTitle>Your Drafts</CardTitle>
                <CardDescription>Continue working on saved promotions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {draftPromos.map((promo) => (
                    <div
                      key={promo.id}
                      className="rounded-lg border p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-slate-900 dark:text-white text-sm">
                          {promo.name}
                        </h4>
                        <Badge variant="outline" className="text-xs">
                          Draft
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        {promo.retailer} • {promo.type}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <Button variant="ghost" size="sm" className="h-7 px-2">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-7 px-2">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-7 px-2 text-red-500">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {draftPromos.length === 0 && (
                    <p className="text-center text-sm text-slate-500 py-4">
                      No draft promotions
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Retailer Agreements Tab */}
        <TabsContent value="agreements" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Retailer Promotional Agreements</CardTitle>
                  <CardDescription>
                    Active agreements and promotional guidelines by retailer
                  </CardDescription>
                </div>
                <Button size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Agreement
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {retailerAgreements.map((agreement) => (
                  <div
                    key={agreement.id}
                    className="rounded-lg border p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                          <ShoppingCart className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900 dark:text-white">
                            {agreement.retailer}
                          </h4>
                          <p className="text-sm text-slate-500">
                            Valid: {agreement.effectiveDate} to {agreement.expiryDate}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1">
                            {agreement.categories.map((cat) => (
                              <Badge key={cat} variant="outline" className="text-xs">
                                {cat}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <Badge
                        className={
                          agreement.status === "active"
                            ? "bg-green-100 text-green-700"
                            : agreement.status === "pending"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-red-100 text-red-700"
                        }
                      >
                        {agreement.status}
                      </Badge>
                    </div>

                    <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                        <p className="text-xs text-slate-500">Max Discount</p>
                        <p className="text-lg font-semibold">
                          {agreement.maxDiscountDepth}%
                        </p>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                        <p className="text-xs text-slate-500">Min Margin</p>
                        <p className="text-lg font-semibold">{agreement.minMargin}%</p>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                        <p className="text-xs text-slate-500">Co-op Funding</p>
                        <p className="text-lg font-semibold">
                          {agreement.coopFundingPercent}%
                        </p>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                        <p className="text-xs text-slate-500">Allowed Types</p>
                        <p className="text-lg font-semibold">
                          {agreement.allowedPromoTypes.length}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid lg:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Display Requirements
                        </p>
                        <ul className="space-y-1">
                          {agreement.displayRequirements.map((req, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-slate-500 flex items-center gap-2"
                            >
                              <CheckCircle2 className="h-3 w-3 text-green-500" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Feature Requirements
                        </p>
                        <ul className="space-y-1">
                          {agreement.featureRequirements.map((req, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-slate-500 flex items-center gap-2"
                            >
                              <CheckCircle2 className="h-3 w-3 text-green-500" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Approval Workflow Tab */}
        <TabsContent value="workflow" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Pending Approvals</CardTitle>
                  <CardDescription>
                    Promotions awaiting your review and approval
                  </CardDescription>
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Pending</SelectItem>
                    <SelectItem value="finance">Finance Review</SelectItem>
                    <SelectItem value="retailer">Retailer Confirm</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.map((approval) => (
                  <div
                    key={approval.id}
                    className="rounded-lg border p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                          <Clock className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900 dark:text-white">
                            {approval.promoName}
                          </h4>
                          <p className="text-sm text-slate-500">
                            {approval.retailer} • Submitted by {approval.submittedBy}
                          </p>
                          <div className="mt-2 flex items-center gap-4 text-sm">
                            <span className="text-slate-500">
                              Budget: ${(approval.budget / 1000).toFixed(0)}K
                            </span>
                            <span className="text-green-600 font-medium">
                              Expected ROI: {approval.expectedROI}x
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge
                          className={
                            approval.daysInQueue > 3
                              ? "bg-red-100 text-red-700"
                              : "bg-amber-100 text-amber-700"
                          }
                        >
                          {approval.daysInQueue} days in queue
                        </Badge>
                        <span className="text-xs text-slate-500">
                          {approval.currentStep}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Approve
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="mr-2 h-4 w-4" />
                        Review Details
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-600">
                        <XCircle className="mr-2 h-4 w-4" />
                        Reject
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Send className="mr-2 h-4 w-4" />
                        Request Changes
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Workflow Analytics */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Approval Time by Step</CardTitle>
                <CardDescription>Average days spent at each workflow stage</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart
                    data={[
                      { step: "Draft", days: 2.1 },
                      { step: "Review", days: 1.5 },
                      { step: "Finance", days: 3.2 },
                      { step: "Retailer", days: 4.5 },
                      { step: "Publish", days: 0.5 },
                    ]}
                    layout="vertical"
                    margin={{ left: 80 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis type="number" tick={{ fill: "#64748b", fontSize: 11 }} />
                    <YAxis
                      type="category"
                      dataKey="step"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                    />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border bg-white p-2 shadow-lg dark:bg-slate-800">
                              <p className="font-medium">{label}</p>
                              <p className="text-sm text-slate-500">
                                Avg: {payload[0].value} days
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="days" radius={[0, 4, 4, 0]}>
                      {[
                        { step: "Draft", days: 2.1 },
                        { step: "Review", days: 1.5 },
                        { step: "Finance", days: 3.2 },
                        { step: "Retailer", days: 4.5 },
                        { step: "Publish", days: 0.5 },
                      ].map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.days > 3 ? "#EF4444" : COLORS[index]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Workflow Insights</CardTitle>
                <CardDescription>Key observations and recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-900 dark:bg-red-900/20">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-900 dark:text-red-100">
                        Retailer Confirmation Bottleneck
                      </p>
                      <p className="text-xs text-red-700 dark:text-red-300 mt-1">
                        Average 4.5 days - consider earlier retailer engagement
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-900 dark:bg-amber-900/20">
                  <div className="flex items-start gap-2">
                    <Clock className="h-4 w-4 text-amber-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                        Finance Review Delay
                      </p>
                      <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">
                        3 promotions waiting {">"}3 days for finance approval
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-green-200 bg-green-50 p-3 dark:border-green-900 dark:bg-green-900/20">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-green-900 dark:text-green-100">
                        Approval Rate
                      </p>
                      <p className="text-xs text-green-700 dark:text-green-300 mt-1">
                        92% of promotions approved on first submission
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
