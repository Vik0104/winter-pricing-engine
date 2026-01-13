"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus, LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  change?: number;
  changeLabel?: string;
  icon?: LucideIcon;
  trend?: "up" | "down" | "stable";
  trendPositive?: boolean;
  className?: string;
  size?: "default" | "large";
}

export function KPICard({
  title,
  value,
  unit,
  change,
  changeLabel = "vs last period",
  icon: Icon,
  trend,
  trendPositive = true,
  className,
  size = "default",
}: KPICardProps) {
  const getTrendIcon = () => {
    if (trend === "up") return TrendingUp;
    if (trend === "down") return TrendingDown;
    return Minus;
  };

  const getTrendColor = () => {
    if (trend === "stable") return "text-slate-500";
    const isPositive =
      (trend === "up" && trendPositive) || (trend === "down" && !trendPositive);
    return isPositive ? "text-green-600" : "text-red-600";
  };

  const TrendIcon = getTrendIcon();

  return (
    <Card className={cn("bg-white dark:bg-slate-900", className)}>
      <CardContent className={cn("p-4", size === "large" && "p-6")}>
        <div className="flex items-center justify-between">
          <p className={cn(
            "font-medium text-slate-500 dark:text-slate-400",
            size === "large" ? "text-sm" : "text-xs"
          )}>
            {title}
          </p>
          {Icon && (
            <div className={cn(
              "rounded-lg bg-slate-100 dark:bg-slate-800",
              size === "large" ? "p-2" : "p-1.5"
            )}>
              <Icon className={cn(
                "text-slate-600 dark:text-slate-400",
                size === "large" ? "h-5 w-5" : "h-4 w-4"
              )} />
            </div>
          )}
        </div>

        <div className="mt-2">
          <div className="flex items-baseline gap-1">
            <span className={cn(
              "font-bold text-slate-900 dark:text-white",
              size === "large" ? "text-3xl" : "text-2xl"
            )}>
              {value}
            </span>
            {unit && (
              <span className={cn(
                "text-slate-500",
                size === "large" ? "text-lg" : "text-sm"
              )}>
                {unit}
              </span>
            )}
          </div>

          {change !== undefined && (
            <div className="mt-1 flex items-center gap-1">
              <TrendIcon className={cn("h-3.5 w-3.5", getTrendColor())} />
              <span className={cn("text-xs font-medium", getTrendColor())}>
                {change > 0 ? "+" : ""}{change}%
              </span>
              <span className="text-xs text-slate-500">{changeLabel}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
