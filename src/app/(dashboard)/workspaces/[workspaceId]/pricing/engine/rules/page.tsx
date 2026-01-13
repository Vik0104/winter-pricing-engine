"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import {
  Sliders,
  Search,
  Plus,
  ArrowRight,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Target,
  TrendingUp,
  Shield,
  Zap,
} from "lucide-react";

import { pricingRules } from "@/features/pricing/data/engine-mock-data";

export default function RulesPage() {
  const workspaceId = useWorkspaceId();
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const ruleTypes = [...new Set(pricingRules.map((r) => r.type))];

  const filteredRules = pricingRules.filter((rule) => {
    const matchesSearch =
      rule.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || rule.type === typeFilter;
    const matchesStatus = statusFilter === "all" || rule.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const activeRules = pricingRules.filter((r) => r.status === "active").length;
  const draftRules = pricingRules.filter((r) => r.status === "draft").length;

  const getRuleTypeIcon = (type: string) => {
    switch (type) {
      case "margin_floor":
      case "margin_ceiling":
        return <Shield className="h-4 w-4" />;
      case "competitive_index":
        return <Target className="h-4 w-4" />;
      case "elasticity_based":
        return <TrendingUp className="h-4 w-4" />;
      case "cost_plus":
        return <Zap className="h-4 w-4" />;
      case "seasonal":
        return <Clock className="h-4 w-4" />;
      default:
        return <Sliders className="h-4 w-4" />;
    }
  };

  const getRuleTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      margin_floor: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      margin_ceiling: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
      competitive_index: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      elasticity_based: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
      cost_plus: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      value_based: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
      promotional: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
      seasonal: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    };
    return (
      <Badge className={colors[type] || "bg-slate-100 text-slate-700"}>
        {type.replace(/_/g, " ")}
      </Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-700">Active</Badge>;
      case "draft":
        return <Badge variant="outline" className="text-slate-500">Draft</Badge>;
      case "disabled":
        return <Badge className="bg-slate-100 text-slate-700">Disabled</Badge>;
      case "expired":
        return <Badge className="bg-red-100 text-red-700">Expired</Badge>;
      default:
        return null;
    }
  };

  const getPriorityBadge = (priority: number) => {
    const labels = ["", "Critical", "High", "Medium", "Low", "Lowest"];
    const colors = [
      "",
      "bg-red-500",
      "bg-orange-500",
      "bg-amber-500",
      "bg-blue-500",
      "bg-slate-400",
    ];
    return (
      <div className="flex items-center gap-1">
        <div className={`h-2 w-2 rounded-full ${colors[priority]}`} />
        <span className="text-xs text-slate-500">{labels[priority]}</span>
      </div>
    );
  };

  const formatConditions = (conditions: typeof pricingRules[0]["conditions"]) => {
    return conditions
      .slice(0, 2)
      .map((c) => `${c.field} ${c.operator} ${c.value}`)
      .join(", ");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Pricing Rules</h1>
          <p className="mt-1 text-slate-500">
            Configure rule-based pricing logic with transparent conditions and actions
          </p>
        </div>
        <Link href={`/workspaces/${workspaceId}/pricing/engine/rules/create`}>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Rule
          </Button>
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                <Sliders className="h-5 w-5 text-slate-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{pricingRules.length}</p>
                <p className="text-sm text-slate-500">Total Rules</p>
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
                <p className="text-2xl font-bold text-green-600">{activeRules}</p>
                <p className="text-sm text-slate-500">Active</p>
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
                <p className="text-2xl font-bold text-amber-600">{draftRules}</p>
                <p className="text-sm text-slate-500">Draft</p>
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
                <p className="text-2xl font-bold text-purple-600">{ruleTypes.length}</p>
                <p className="text-sm text-slate-500">Rule Types</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search rules..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Rule Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {ruleTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type.replace(/_/g, " ")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="disabled">Disabled</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Rules List */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All ({filteredRules.length})</TabsTrigger>
          <TabsTrigger value="active">Active ({filteredRules.filter((r) => r.status === "active").length})</TabsTrigger>
          <TabsTrigger value="draft">Draft ({filteredRules.filter((r) => r.status === "draft").length})</TabsTrigger>
        </TabsList>

        {["all", "active", "draft"].map((tab) => (
          <TabsContent key={tab} value={tab} className="mt-4">
            <div className="space-y-3">
              {filteredRules
                .filter((r) => tab === "all" || r.status === tab)
                .sort((a, b) => a.priority - b.priority)
                .map((rule) => (
                  <Link
                    key={rule.id}
                    href={`/workspaces/${workspaceId}/pricing/engine/rules/${rule.id}`}
                  >
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                              {getRuleTypeIcon(rule.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-semibold text-slate-900 dark:text-white">
                                  {rule.name}
                                </h3>
                                {getRuleTypeBadge(rule.type)}
                                {getStatusBadge(rule.status)}
                              </div>
                              <p className="text-sm text-slate-500 mt-1 line-clamp-1">
                                {rule.description}
                              </p>
                              <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                                <span>
                                  Conditions: {formatConditions(rule.conditions)}
                                  {rule.conditions.length > 2 && ` (+${rule.conditions.length - 2} more)`}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            {getPriorityBadge(rule.priority)}
                            <div className="flex items-center gap-2">
                              {rule.applicableSegments.length > 0 && (
                                <Badge variant="outline" className="text-xs">
                                  {rule.applicableSegments.length} segments
                                </Badge>
                              )}
                              {rule.applicableChannels.length > 0 && (
                                <Badge variant="outline" className="text-xs">
                                  {rule.applicableChannels.length} channels
                                </Badge>
                              )}
                            </div>
                            <span className="text-xs text-slate-400">
                              Since {(() => { const d = new Date(rule.effectiveFrom); return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`; })()}
                            </span>
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-400 mt-3" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Rule Types Legend */}
      <Card>
        <CardHeader>
          <CardTitle>Rule Types Reference</CardTitle>
          <CardDescription>Understanding different pricing rule types and their purposes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { type: "margin_floor", desc: "Minimum margin threshold", icon: Shield },
              { type: "margin_ceiling", desc: "Maximum margin/price limit", icon: Shield },
              { type: "competitive_index", desc: "Price vs competitor ratio", icon: Target },
              { type: "elasticity_based", desc: "Price optimization by demand", icon: TrendingUp },
              { type: "cost_plus", desc: "Cost plus markup pricing", icon: Zap },
              { type: "value_based", desc: "Value perception pricing", icon: Target },
              { type: "promotional", desc: "Promotional price rules", icon: AlertTriangle },
              { type: "seasonal", desc: "Time-based adjustments", icon: Clock },
            ].map((item) => (
              <div key={item.type} className="flex items-start gap-2 p-2 rounded border dark:border-slate-700">
                <item.icon className="h-4 w-4 text-slate-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white capitalize">
                    {item.type.replace(/_/g, " ")}
                  </p>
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
