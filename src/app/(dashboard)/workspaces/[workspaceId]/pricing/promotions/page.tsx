"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { KPICard } from "@/features/pricing/components/charts/kpi-card";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import {
  Megaphone,
  Calendar,
  BarChart3,
  TrendingUp,
  DollarSign,
  Filter,
  Plus,
  ArrowRight,
  Clock,
  Target,
} from "lucide-react";

import { promotions, promoEffectiveness } from "@/features/pricing/data/mock-data";

const statusConfig = {
  draft: { label: "Draft", color: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
  planned: { label: "Planned", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300" },
  active: { label: "Active", color: "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300" },
  completed: { label: "Completed", color: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
  cancelled: { label: "Cancelled", color: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300" },
};

const typeConfig = {
  discount: { label: "Discount", color: "bg-purple-100 text-purple-700" },
  bogo: { label: "BOGO", color: "bg-pink-100 text-pink-700" },
  bundle: { label: "Bundle", color: "bg-indigo-100 text-indigo-700" },
  loyalty: { label: "Loyalty", color: "bg-amber-100 text-amber-700" },
  seasonal: { label: "Seasonal", color: "bg-teal-100 text-teal-700" },
};

export default function PromotionsPage() {
  const workspaceId = useWorkspaceId();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  // Filter promotions
  const filteredPromos = promotions.filter((promo) => {
    if (statusFilter !== "all" && promo.status !== statusFilter) return false;
    if (typeFilter !== "all" && promo.type !== typeFilter) return false;
    return true;
  });

  // Calculate metrics
  const activePromos = promotions.filter((p) => p.status === "active").length;
  const plannedPromos = promotions.filter((p) => p.status === "planned").length;
  const totalBudget = promotions
    .filter((p) => p.status === "active" || p.status === "planned")
    .reduce((sum, p) => sum + p.budget, 0);
  const avgROI = promoEffectiveness.reduce((sum, p) => sum + p.roi, 0) / promoEffectiveness.length;

  const formatCurrency = (value: number) => {
    if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
    if (value >= 1000000) return `${(value / 1000000).toFixed(0)}M`;
    return value.toLocaleString();
  };

  const formatDate = (dateString: string) => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const d = new Date(dateString);
    return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Promotion Planning
          </h1>
          <p className="mt-1 text-slate-500">
            Plan, manage, and analyze promotional campaigns
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Promotion
        </Button>
      </div>

      {/* Quick Navigation */}
      <div className="grid gap-4 md:grid-cols-2">
        <Link href={`/workspaces/${workspaceId}/pricing/promotions/calendar`}>
          <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900/30">
                  <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    Promo Calendar
                  </h3>
                  <p className="text-sm text-slate-500">
                    View promotions timeline and schedule
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400" />
            </CardContent>
          </Card>
        </Link>

        <Link href={`/workspaces/${workspaceId}/pricing/promotions/effectiveness`}>
          <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-green-100 p-3 dark:bg-green-900/30">
                  <BarChart3 className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    Effectiveness Analysis
                  </h3>
                  <p className="text-sm text-slate-500">
                    Measure ROI and promotion performance
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400" />
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Promo KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Active Promotions"
          value={activePromos.toString()}
          icon={Megaphone}
        />
        <KPICard
          title="Planned"
          value={plannedPromos.toString()}
          icon={Calendar}
        />
        <KPICard
          title="Total Budget"
          value={formatCurrency(totalBudget)}
          unit="USD"
          icon={DollarSign}
        />
        <KPICard
          title="Avg ROI"
          value={avgROI.toFixed(1)}
          unit="x"
          change={avgROI > 2 ? 15 : -10}
          changeLabel={avgROI > 2 ? "above target" : "below target"}
          trend={avgROI > 2 ? "up" : "down"}
          trendPositive={avgROI > 2}
          icon={TrendingUp}
        />
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-4 py-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Filters:</span>
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="planned">Planned</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="discount">Discount</SelectItem>
              <SelectItem value="bogo">BOGO</SelectItem>
              <SelectItem value="bundle">Bundle</SelectItem>
              <SelectItem value="loyalty">Loyalty</SelectItem>
              <SelectItem value="seasonal">Seasonal</SelectItem>
            </SelectContent>
          </Select>
          {(statusFilter !== "all" || typeFilter !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setStatusFilter("all");
                setTypeFilter("all");
              }}
            >
              Clear filters
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Promotions List */}
      <div className="space-y-4">
        {filteredPromos.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Megaphone className="h-12 w-12 mx-auto text-slate-400 mb-4" />
              <p className="text-slate-500">No promotions match your filters</p>
            </CardContent>
          </Card>
        ) : (
          filteredPromos.map((promo) => {
            const status = statusConfig[promo.status];
            const type = typeConfig[promo.type];
            const isActive = promo.status === "active";
            const budgetUsed = promo.actualSpend
              ? (promo.actualSpend / promo.budget) * 100
              : 0;
            const salesLiftAchieved = promo.actualSalesLift
              ? (promo.actualSalesLift / promo.targetSalesLift) * 100
              : 0;

            return (
              <Card key={promo.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                          {promo.name}
                        </h3>
                        <Badge className={type.color}>{type.label}</Badge>
                        <Badge className={status.color}>{status.label}</Badge>
                      </div>

                      {promo.description && (
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                          {promo.description}
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {formatDate(promo.startDate)} - {formatDate(promo.endDate)}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          Budget: {formatCurrency(promo.budget)} USD
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="h-4 w-4" />
                          Target Lift: {promo.targetSalesLift}%
                        </div>
                      </div>

                      {/* Products */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {promo.products.slice(0, 3).map((product, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {product.productName}
                            {product.discountPercent && ` (-${product.discountPercent}%)`}
                          </Badge>
                        ))}
                        {promo.products.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{promo.products.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Progress/Results */}
                    <div className="lg:w-64 space-y-3">
                      {(isActive || promo.status === "completed") && (
                        <>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-slate-500">Budget Used</span>
                              <span className="font-medium">{budgetUsed.toFixed(0)}%</span>
                            </div>
                            <Progress value={budgetUsed} className="h-2" />
                          </div>

                          {promo.actualSalesLift !== undefined && (
                            <div>
                              <div className="flex justify-between text-sm mb-1">
                                <span className="text-slate-500">Sales Lift vs Target</span>
                                <span className={`font-medium ${
                                  salesLiftAchieved >= 100 ? "text-green-600" : "text-amber-600"
                                }`}>
                                  {salesLiftAchieved.toFixed(0)}%
                                </span>
                              </div>
                              <Progress
                                value={Math.min(salesLiftAchieved, 100)}
                                className="h-2"
                              />
                            </div>
                          )}

                          {promo.roi !== undefined && (
                            <div className="flex justify-between items-center pt-2 border-t dark:border-slate-700">
                              <span className="text-sm text-slate-500">ROI</span>
                              <span className={`text-lg font-semibold ${
                                promo.roi >= 2 ? "text-green-600" : "text-amber-600"
                              }`}>
                                {promo.roi.toFixed(1)}x
                              </span>
                            </div>
                          )}
                        </>
                      )}

                      {promo.status === "planned" && (
                        <div className="text-center py-4">
                          <Calendar className="h-8 w-8 mx-auto text-blue-500 mb-2" />
                          <p className="text-sm text-slate-500">
                            Starts {formatDate(promo.startDate)}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
