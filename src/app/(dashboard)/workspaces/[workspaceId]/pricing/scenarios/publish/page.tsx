"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Send,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Server,
  Cloud,
  FileSpreadsheet,
  Calendar,
  Play,
  Pause,
} from "lucide-react";

import { publications } from "@/features/pricing/data/scenarios-mock-data";

export default function PublicationPage() {
  const [activeTab, setActiveTab] = useState("all");

  const pendingPubs = publications.filter((p) => p.status === "pending");
  const processingPubs = publications.filter((p) => p.status === "processing");
  const completedPubs = publications.filter((p) => p.status === "completed");
  const failedPubs = publications.filter((p) => p.status === "failed");
  const scheduledPubs = publications.filter((p) => p.type === "scheduled" && p.status === "pending");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "pending":
        return <Clock className="h-5 w-5 text-amber-500" />;
      case "processing":
        return <RefreshCw className="h-5 w-5 text-blue-500 animate-spin" />;
      case "failed":
        return <XCircle className="h-5 w-5 text-red-500" />;
      case "cancelled":
        return <XCircle className="h-5 w-5 text-slate-400" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-700">Completed</Badge>;
      case "pending":
        return <Badge className="bg-amber-100 text-amber-700">Pending</Badge>;
      case "processing":
        return <Badge className="bg-blue-100 text-blue-700">Processing</Badge>;
      case "failed":
        return <Badge className="bg-red-100 text-red-700">Failed</Badge>;
      case "cancelled":
        return <Badge variant="outline" className="text-slate-500">Cancelled</Badge>;
      default:
        return null;
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case "erp":
        return <Server className="h-4 w-4" />;
      case "pos":
        return <Server className="h-4 w-4" />;
      case "ecommerce":
        return <Cloud className="h-4 w-4" />;
      case "csv":
      case "catalog":
        return <FileSpreadsheet className="h-4 w-4" />;
      case "api":
        return <Cloud className="h-4 w-4" />;
      default:
        return <Send className="h-4 w-4" />;
    }
  };

  const filteredPublications = publications.filter((pub) => {
    if (activeTab === "all") return true;
    return pub.status === activeTab;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Price Publication</h1>
          <p className="mt-1 text-slate-500">
            Publish approved prices to ERP, POS, and e-commerce systems
          </p>
        </div>
        <Button>
          <Send className="mr-2 h-4 w-4" />
          New Publication
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                <Send className="h-5 w-5 text-slate-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{publications.length}</p>
                <p className="text-sm text-slate-500">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                <Clock className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">{pendingPubs.length}</p>
                <p className="text-sm text-slate-500">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <RefreshCw className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">{processingPubs.length}</p>
                <p className="text-sm text-slate-500">Processing</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{completedPubs.length}</p>
                <p className="text-sm text-slate-500">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <Calendar className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-600">{scheduledPubs.length}</p>
                <p className="text-sm text-slate-500">Scheduled</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Publication Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({publications.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pendingPubs.length})</TabsTrigger>
          <TabsTrigger value="processing">Processing ({processingPubs.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedPubs.length})</TabsTrigger>
          <TabsTrigger value="failed">Failed ({failedPubs.length})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="space-y-4">
            {filteredPublications.map((pub) => {
              const progressPercent = (pub.processedRecords / pub.priceRecords) * 100;

              return (
                <Card key={pub.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        {getStatusIcon(pub.status)}
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-slate-900 dark:text-white">
                              {pub.destination}
                            </h3>
                            {getStatusBadge(pub.status)}
                            <Badge variant="outline" className="flex items-center gap-1">
                              {getFormatIcon(pub.format)}
                              {pub.format.toUpperCase()}
                            </Badge>
                            {pub.type === "scheduled" && (
                              <Badge className="bg-purple-100 text-purple-700">
                                <Calendar className="mr-1 h-3 w-3" />
                                Scheduled
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-500 mt-1">
                            {pub.type === "scheduled"
                              ? `Scheduled for ${(() => { const d = new Date(pub.scheduledAt || ""); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()} ${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}`; })()}`
                              : pub.publishedAt
                              ? `Published on ${(() => { const d = new Date(pub.publishedAt); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()} ${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}`; })()}`
                              : "Awaiting publication"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {pub.status === "pending" && (
                          <>
                            <Button variant="outline" size="sm">
                              <Play className="mr-1 h-4 w-4" />
                              Start
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-600">
                              Cancel
                            </Button>
                          </>
                        )}
                        {pub.status === "processing" && (
                          <Button variant="outline" size="sm">
                            <Pause className="mr-1 h-4 w-4" />
                            Pause
                          </Button>
                        )}
                        {pub.status === "failed" && (
                          <Button variant="outline" size="sm">
                            <RefreshCw className="mr-1 h-4 w-4" />
                            Retry
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-slate-500">
                          Records: {pub.processedRecords.toLocaleString()} / {pub.priceRecords.toLocaleString()}
                        </span>
                        <span className="text-slate-500">{progressPercent.toFixed(0)}%</span>
                      </div>
                      <Progress value={progressPercent} className="h-2" />
                      {pub.failedRecords > 0 && (
                        <div className="flex items-center gap-1 mt-2 text-sm text-red-600">
                          <AlertTriangle className="h-4 w-4" />
                          {pub.failedRecords} records failed
                        </div>
                      )}
                    </div>

                    {/* Error Log */}
                    {pub.errorLog && pub.errorLog.length > 0 && (
                      <div className="mt-4 p-3 rounded bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                        <p className="text-sm font-medium text-red-700 dark:text-red-400 mb-2">Error Log</p>
                        <ul className="space-y-1">
                          {pub.errorLog.map((error, i) => (
                            <li key={i} className="text-sm text-red-600 dark:text-red-400 flex items-start gap-1">
                              <span className="h-1 w-1 rounded-full bg-red-500 mt-2" />
                              {error}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Timestamps */}
                    <div className="flex items-center gap-6 mt-4 pt-4 border-t dark:border-slate-700 text-sm text-slate-500">
                      <span>Published by: {pub.publishedBy}</span>
                      {pub.completedAt && (
                        <span>
                          Completed: {(() => { const d = new Date(pub.completedAt); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()} ${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}`; })()}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Empty State */}
      {filteredPublications.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Send className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">No publications found</h3>
            <p className="text-slate-500">
              No publications match the selected status filter.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Publication Formats Reference */}
      <Card>
        <CardHeader>
          <CardTitle>Publication Formats</CardTitle>
          <CardDescription>Supported output formats and destinations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { format: "erp", name: "ERP Integration", desc: "Direct SAP S/4HANA integration", icon: Server },
              { format: "pos", name: "POS Systems", desc: "Point of sale price updates", icon: Server },
              { format: "ecommerce", name: "E-commerce", desc: "API integration with online platforms", icon: Cloud },
              { format: "catalog", name: "Price Catalog", desc: "Formatted price lists", icon: FileSpreadsheet },
              { format: "csv", name: "CSV Export", desc: "Flat file for manual upload", icon: FileSpreadsheet },
              { format: "api", name: "API Webhook", desc: "Custom API endpoint delivery", icon: Cloud },
            ].map((item) => (
              <div key={item.format} className="flex items-start gap-3 p-3 rounded border dark:border-slate-700">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-slate-100 dark:bg-slate-800">
                  <item.icon className="h-4 w-4 text-slate-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
