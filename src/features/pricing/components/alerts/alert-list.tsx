"use client";

import React from "react";
import { AlertCard } from "./alert-card";
import type { PricingAlert } from "../../types";
import { cn } from "@/lib/utils";

interface AlertListProps {
  alerts: PricingAlert[];
  title?: string;
  showViewAll?: boolean;
  viewAllHref?: string;
  maxItems?: number;
  emptyMessage?: string;
  className?: string;
}

export function AlertList({
  alerts,
  title,
  showViewAll = false,
  viewAllHref,
  maxItems,
  emptyMessage = "No alerts to display",
  className,
}: AlertListProps) {
  const displayedAlerts = maxItems ? alerts.slice(0, maxItems) : alerts;

  if (alerts.length === 0) {
    return (
      <div className={cn("text-center py-8", className)}>
        <p className="text-slate-500 dark:text-slate-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={className}>
      {(title || showViewAll) && (
        <div className="mb-4 flex items-center justify-between">
          {title && (
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {title}
            </h2>
          )}
          {showViewAll && viewAllHref && (
            <a
              href={viewAllHref}
              className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              View all →
            </a>
          )}
        </div>
      )}
      <div className="space-y-3">
        {displayedAlerts.map((alert) => (
          <AlertCard key={alert.id} alert={alert} />
        ))}
      </div>
      {maxItems && alerts.length > maxItems && (
        <p className="mt-3 text-center text-sm text-slate-500">
          +{alerts.length - maxItems} more alerts
        </p>
      )}
    </div>
  );
}
