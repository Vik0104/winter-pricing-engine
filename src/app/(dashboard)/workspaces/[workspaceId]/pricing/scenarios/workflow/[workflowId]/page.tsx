"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  ArrowLeft,
  User,
  MessageSquare,
  FileText,
  TrendingUp,
  DollarSign,
  Send,
  RotateCcw,
  ChevronRight,
} from "lucide-react";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { workflowApprovals } from "@/features/pricing/data/scenarios-mock-data";

export default function WorkflowDetailPage() {
  const params = useParams();
  const workspaceId = useWorkspaceId();
  const workflowId = params.workflowId as string;
  const [comment, setComment] = useState("");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const workflow = workflowApprovals.find((w) => w.id === workflowId);

  if (!workflow) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <AlertTriangle className="h-12 w-12 text-amber-500 mb-4" />
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Workflow Not Found</h2>
        <p className="text-slate-500 mt-2">The requested workflow could not be found.</p>
        <Link href={`/workspaces/${workspaceId}/pricing/scenarios/workflow`}>
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Workflow Queue
          </Button>
        </Link>
      </div>
    );
  }

  const getStageStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "in_progress":
        return <Clock className="h-5 w-5 text-blue-500" />;
      case "rejected":
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <div className="h-5 w-5 rounded-full border-2 border-slate-300" />;
    }
  };

  const getStageStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-700">Completed</Badge>;
      case "in_progress":
        return <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>;
      case "rejected":
        return <Badge className="bg-red-100 text-red-700">Rejected</Badge>;
      default:
        return <Badge variant="outline" className="text-slate-500">Pending</Badge>;
    }
  };

  const currentStage = workflow.stages.find((s) => s.status === "in_progress");
  const completedStages = workflow.stages.filter((s) => s.status === "completed").length;
  const totalStages = workflow.stages.length;
  const progressPercent = (completedStages / totalStages) * 100;

  // Mock price changes data
  const priceChanges = [
    { id: "pc-1", sku: "BEV-001", product: "Cola Premium 2L", currentPrice: 2500, newPrice: 2750, change: 10, flagged: false },
    { id: "pc-2", sku: "BEV-002", product: "Naranja Light 1.5L", currentPrice: 1800, newPrice: 1950, change: 8.3, flagged: false },
    { id: "pc-3", sku: "BEV-003", product: "Agua Mineral 500ml", currentPrice: 800, newPrice: 950, change: 18.75, flagged: true },
    { id: "pc-4", sku: "BEV-004", product: "Energy Drink 250ml", currentPrice: 1500, newPrice: 1650, change: 10, flagged: false },
    { id: "pc-5", sku: "BEV-005", product: "Jugo Manzana 1L", currentPrice: 1200, newPrice: 1100, change: -8.3, flagged: true },
  ];

  const handleApprove = () => {
    console.log("Approving workflow with comment:", comment);
  };

  const handleReturn = () => {
    console.log("Returning workflow for modifications with comment:", comment);
  };

  const handleReject = () => {
    console.log("Rejecting workflow with comment:", comment);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={`/workspaces/${workspaceId}/pricing/scenarios/workflow`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Workflow Review
            </h1>
            <p className="text-slate-500">
              {workflow.id} | {workflow.totalPriceChanges} price changes
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {workflow.flaggedItems > 0 && (
            <Badge className="bg-amber-100 text-amber-700">
              <AlertTriangle className="mr-1 h-3 w-3" />
              {workflow.flaggedItems} Flagged Items
            </Badge>
          )}
          <Badge
            variant="outline"
            className={
              workflow.priority === "high"
                ? "border-red-300 text-red-600"
                : workflow.priority === "medium"
                ? "border-amber-300 text-amber-600"
                : ""
            }
          >
            {workflow.priority} priority
          </Badge>
        </div>
      </div>

      {/* Workflow Progress Stepper */}
      <Card>
        <CardHeader>
          <CardTitle>Approval Progress</CardTitle>
          <CardDescription>
            Stage {completedStages + 1} of {totalStages} | {progressPercent.toFixed(0)}% complete
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <Progress value={progressPercent} className="h-2" />
          </div>
          <div className="flex items-center justify-between">
            {workflow.stages.map((stage, index) => (
              <div
                key={stage.id}
                className={`flex flex-col items-center ${
                  index < workflow.stages.length - 1 ? "flex-1" : ""
                }`}
              >
                <div className="flex items-center w-full">
                  <div className="flex flex-col items-center">
                    {getStageStatusIcon(stage.status)}
                    <span className="text-xs mt-1 text-slate-500 capitalize">
                      {stage.type.replace("_", " ")}
                    </span>
                  </div>
                  {index < workflow.stages.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 ${
                        stage.status === "completed"
                          ? "bg-green-500"
                          : "bg-slate-200 dark:bg-slate-700"
                      }`}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Price Changes Table - 2 columns */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Price Changes</CardTitle>
              <CardDescription>
                Review proposed price changes for this workflow
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b dark:border-slate-700">
                      <th className="text-left py-3 px-4 font-medium text-slate-500">SKU</th>
                      <th className="text-left py-3 px-4 font-medium text-slate-500">Product</th>
                      <th className="text-right py-3 px-4 font-medium text-slate-500">Current</th>
                      <th className="text-right py-3 px-4 font-medium text-slate-500">New</th>
                      <th className="text-right py-3 px-4 font-medium text-slate-500">Change</th>
                      <th className="text-center py-3 px-4 font-medium text-slate-500">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {priceChanges.map((item) => (
                      <tr
                        key={item.id}
                        className={`border-b dark:border-slate-700 ${
                          item.flagged ? "bg-amber-50 dark:bg-amber-900/10" : ""
                        }`}
                      >
                        <td className="py-3 px-4 font-mono text-xs">{item.sku}</td>
                        <td className="py-3 px-4 text-slate-900 dark:text-white">
                          {item.product}
                        </td>
                        <td className="text-right py-3 px-4">
                          {item.currentPrice.toLocaleString()} USD
                        </td>
                        <td className="text-right py-3 px-4 font-medium">
                          {item.newPrice.toLocaleString()} USD
                        </td>
                        <td className="text-right py-3 px-4">
                          <span
                            className={
                              item.change >= 0 ? "text-green-600" : "text-red-600"
                            }
                          >
                            {item.change >= 0 ? "+" : ""}
                            {item.change.toFixed(1)}%
                          </span>
                        </td>
                        <td className="text-center py-3 px-4">
                          {item.flagged ? (
                            <Badge className="bg-amber-100 text-amber-700">
                              <AlertTriangle className="mr-1 h-3 w-3" />
                              Review
                            </Badge>
                          ) : (
                            <Badge className="bg-green-100 text-green-700">
                              <CheckCircle className="mr-1 h-3 w-3" />
                              OK
                            </Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Stage History */}
          <Card>
            <CardHeader>
              <CardTitle>Approval History</CardTitle>
              <CardDescription>Comments and decisions from previous stages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {workflow.stages
                  .filter((s) => s.status === "completed" || s.status === "in_progress")
                  .map((stage) => (
                    <div
                      key={stage.id}
                      className="flex items-start gap-4 p-4 rounded-lg border dark:border-slate-700"
                    >
                      <div className="flex-shrink-0">
                        {getStageStatusIcon(stage.status)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-slate-900 dark:text-white capitalize">
                              {stage.type.replace("_", " ")}
                            </span>
                            {getStageStatusBadge(stage.status)}
                          </div>
                          {stage.completedAt && (
                            <span className="text-xs text-slate-500">
                              {(() => { const d = new Date(stage.completedAt); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()} ${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}`; })()}
                            </span>
                          )}
                        </div>
                        <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                          <User className="h-4 w-4" />
                          <span>
                            Assignees: {stage.assignees.join(", ")}
                          </span>
                        </div>
                        {stage.comments && stage.comments.length > 0 && (
                          <div className="mt-3 space-y-2">
                            {stage.comments.map((comment, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-2 p-2 rounded bg-slate-50 dark:bg-slate-800"
                              >
                                <MessageSquare className="h-4 w-4 text-slate-400 mt-0.5" />
                                <div>
                                  <p className="text-sm text-slate-900 dark:text-white">
                                    {comment.content}
                                  </p>
                                  <p className="text-xs text-slate-500 mt-1">
                                    {comment.author} • {(() => { const d = new Date(comment.timestamp); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()} ${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}`; })()}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar - 1 column */}
        <div className="space-y-4">
          {/* Impact Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Impact Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-500">
                    <DollarSign className="h-4 w-4" />
                    <span className="text-sm">Revenue Impact</span>
                  </div>
                  <span className="font-semibold text-green-600">+2.5B USD</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-500">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-sm">Margin Impact</span>
                  </div>
                  <span className="font-semibold text-green-600">+1.8%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-500">
                    <FileText className="h-4 w-4" />
                    <span className="text-sm">Products Affected</span>
                  </div>
                  <span className="font-semibold">{workflow.totalPriceChanges}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-500">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="text-sm">Flagged Items</span>
                  </div>
                  <span className="font-semibold text-amber-600">{workflow.flaggedItems}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Decision Panel */}
          {currentStage && (
            <Card className="border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle>Your Decision</CardTitle>
                <CardDescription>
                  You are reviewing as {currentStage.type.replace("_", " ")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                      Comments (required for return/reject)
                    </label>
                    <Textarea
                      placeholder="Add your comments..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="min-h-24"
                    />
                  </div>
                  <div className="space-y-2">
                    <Button
                      className="w-full bg-green-600 hover:bg-green-700"
                      onClick={handleApprove}
                    >
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Approve
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-amber-300 text-amber-600 hover:bg-amber-50"
                      onClick={handleReturn}
                      disabled={!comment}
                    >
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Return for Modifications
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-red-300 text-red-600 hover:bg-red-50"
                      onClick={handleReject}
                      disabled={!comment}
                    >
                      <XCircle className="mr-2 h-4 w-4" />
                      Reject
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" />
                  View Full Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Contact Submitter
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Send className="mr-2 h-4 w-4" />
                  Preview Publication
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
