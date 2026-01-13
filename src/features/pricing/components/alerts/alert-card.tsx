"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  Percent,
  MapPin,
  Clock,
  User,
  ChevronRight,
  GitBranch,
  Megaphone,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import type { PricingAlert } from "../../types";

interface AlertCardProps {
  alert: PricingAlert;
  showFullDescription?: boolean;
}

const severityConfig = {
  critical: {
    bg: "bg-red-50 dark:bg-red-900/20",
    border: "border-red-200 dark:border-red-800",
    icon: "text-red-500",
    badge: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300",
  },
  warning: {
    bg: "bg-amber-50 dark:bg-amber-900/20",
    border: "border-amber-200 dark:border-amber-800",
    icon: "text-amber-500",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
  },
  info: {
    bg: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-200 dark:border-blue-800",
    icon: "text-blue-500",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
  },
};

const statusConfig = {
  open: { label: "Open", color: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300" },
  acknowledged: { label: "Acknowledged", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300" },
  in_progress: { label: "In Progress", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300" },
  resolved: { label: "Resolved", color: "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300" },
  dismissed: { label: "Dismissed", color: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
};

const categoryIcons = {
  discount: Percent,
  margin: GitBranch,
  regional: MapPin,
  promo: Megaphone,
};

export function AlertCard({ alert, showFullDescription = false }: AlertCardProps) {
  const workspaceId = useWorkspaceId();
  const config = severityConfig[alert.severity];
  const status = statusConfig[alert.status];
  const CategoryIcon = categoryIcons[alert.category];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return "Just now";
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    // Use fixed format to avoid hydration mismatch
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  return (
    <Link href={`/workspaces/${workspaceId}/pricing/alerts/${alert.id}`}>
      <div
        className={cn(
          "rounded-xl border p-4 transition-all hover:shadow-md cursor-pointer",
          config.bg,
          config.border
        )}
      >
        <div className="flex items-start gap-4">
          <div className={cn("rounded-lg bg-white p-2 dark:bg-slate-800 shadow-sm", config.icon)}>
            <CategoryIcon className="h-5 w-5" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-slate-900 dark:text-white truncate">
                {alert.title}
              </h3>
              <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", config.badge)}>
                {alert.severity}
              </span>
              <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", status.color)}>
                {status.label}
              </span>
            </div>

            <p className={cn(
              "mt-1 text-sm text-slate-600 dark:text-slate-400",
              !showFullDescription && "line-clamp-2"
            )}>
              {alert.description}
            </p>

            <div className="mt-3 flex items-center gap-4 text-sm flex-wrap">
              <div className="flex items-center gap-1">
                <span className="text-slate-500">Current:</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {alert.currentValue}{alert.metric.includes("%") ? "" : "%"}
                </span>
                {alert.trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-red-500" />
                ) : alert.trend === "down" ? (
                  <TrendingDown className="h-4 w-4 text-green-500" />
                ) : null}
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500">Threshold:</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {alert.threshold}{alert.metric.includes("%") ? "" : "%"}
                </span>
              </div>
              {alert.impact && (
                <div className="flex items-center gap-1">
                  <span className="text-slate-500">Impact:</span>
                  <span className="font-medium text-red-600">
                    {alert.impact.toLocaleString()} {alert.impactUnit}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatDate(alert.createdAt)}
                </div>
                {alert.assigneeName && (
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {alert.assigneeName}
                  </div>
                )}
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
