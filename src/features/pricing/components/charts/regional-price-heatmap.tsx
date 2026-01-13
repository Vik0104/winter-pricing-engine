"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

interface RegionalPriceData {
  region: string;
  brand: string;
  priceIndex: number;
  volume: number;
}

interface RegionalPriceHeatmapProps {
  data: RegionalPriceData[];
  title?: string;
  description?: string;
  baseRegion?: string;
  insight?: string;
}

export function RegionalPriceHeatmap({
  data,
  title = "Regional Price Positioning",
  description,
  baseRegion = "Norte",
  insight,
}: RegionalPriceHeatmapProps) {
  const regions = [...new Set(data.map((d) => d.region))];
  const brands = [...new Set(data.map((d) => d.brand))];

  const getColor = (priceIndex: number) => {
    if (priceIndex >= 103) return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
    if (priceIndex >= 101) return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
    if (priceIndex >= 99) return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
    return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300";
  };

  const getValue = (region: string, brand: string) => {
    return data.find((d) => d.region === region && d.brand === brand);
  };

  const getRegionVolume = (region: string) => {
    return data
      .filter((d) => d.region === region)
      .reduce((sum, d) => sum + d.volume, 0);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {description || `Price index relative to ${baseRegion} = 100`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="p-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Region
                </th>
                {brands.map((brand) => (
                  <th
                    key={brand}
                    className="p-3 text-center text-sm font-medium text-slate-500 dark:text-slate-400"
                  >
                    {brand}
                  </th>
                ))}
                <th className="p-3 text-right text-sm font-medium text-slate-500 dark:text-slate-400">
                  Volume (MM Lt)
                </th>
              </tr>
            </thead>
            <tbody>
              {regions.map((region, idx) => (
                <tr
                  key={region}
                  className={cn(
                    "border-t dark:border-slate-700",
                    region === baseRegion && "bg-slate-50 dark:bg-slate-800/50"
                  )}
                >
                  <td className="p-3 font-medium text-slate-900 dark:text-white">
                    {region}
                    {region === baseRegion && (
                      <span className="ml-2 text-xs text-slate-500">(base)</span>
                    )}
                  </td>
                  {brands.map((brand) => {
                    const value = getValue(region, brand);
                    return (
                      <td key={`${region}-${brand}`} className="p-3 text-center">
                        {value && (
                          <span
                            className={cn(
                              "inline-flex items-center justify-center rounded-lg px-3 py-1 text-sm font-semibold min-w-[48px]",
                              getColor(value.priceIndex)
                            )}
                          >
                            {value.priceIndex}
                          </span>
                        )}
                      </td>
                    );
                  })}
                  <td className="p-3 text-right text-slate-600 dark:text-slate-400 font-medium">
                    {getRegionVolume(region).toFixed(1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t pt-4 dark:border-slate-700">
          <span className="text-sm text-slate-500">Price Index:</span>
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded bg-red-500" />
            <span className="text-xs text-slate-600 dark:text-slate-400">≥103 (Premium)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded bg-amber-500" />
            <span className="text-xs text-slate-600 dark:text-slate-400">101-102</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded bg-green-500" />
            <span className="text-xs text-slate-600 dark:text-slate-400">99-100</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded bg-blue-500" />
            <span className="text-xs text-slate-600 dark:text-slate-400">&lt;99 (Discount)</span>
          </div>
        </div>

        {insight && (
          <div className="mt-4 rounded-lg bg-purple-50 p-4 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
            <div className="flex items-start gap-2">
              <Lightbulb className="h-5 w-5 text-purple-600 dark:text-purple-400 mt-0.5 shrink-0" />
              <p className="text-sm font-medium text-purple-800 dark:text-purple-200">
                {insight}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
