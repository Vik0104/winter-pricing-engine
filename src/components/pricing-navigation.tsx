"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  Percent,
  GitBranch,
  MapPin,
  Megaphone,
  Calendar,
  CalendarDays,
  BarChart3,
  Lightbulb,
  Bell,
  CheckSquare,
  FileText,
  ChevronDown,
  ChevronRight,
  DollarSign,
  Calculator,
  Database,
  Layers,
  Sliders,
  Eye,
  Send,
  Workflow,
  PieChart,
  Settings,
  Tag,
  Target,
  Wallet,
  Sparkles,
  ClipboardList,
  FileCheck,
  LineChart,
  ShoppingCart,
} from "lucide-react";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  badge?: number | null;
  children?: NavItem[];
}

// Price Diagnostics - analytics and insights from price overview to actions
const priceDiagnosticsNav: NavItem[] = [
  {
    title: "Overview",
    icon: LayoutDashboard,
    href: "/pricing",
  },
  {
    title: "Discount Management",
    icon: Percent,
    href: "/pricing/discount",
    children: [
      { title: "Variance Analysis", icon: BarChart3, href: "/pricing/discount/variance" },
      { title: "By Retailer", icon: GitBranch, href: "/pricing/discount/retailer" },
    ],
  },
  {
    title: "Channel Margin",
    icon: GitBranch,
    href: "/pricing/channel",
    children: [
      { title: "Margin Trends", icon: TrendingUp, href: "/pricing/channel/trends" },
    ],
  },
  {
    title: "Regional Pricing",
    icon: MapPin,
    href: "/pricing/regional",
    children: [
      { title: "Region Comparison", icon: BarChart3, href: "/pricing/regional/comparison" },
    ],
  },
  {
    title: "Promotions",
    icon: Megaphone,
    children: [
      { title: "Planning", icon: Calendar, href: "/pricing/promotions" },
      { title: "Calendar", icon: CalendarDays, href: "/pricing/promotions/calendar" },
      { title: "Effectiveness", icon: BarChart3, href: "/pricing/promotions/effectiveness" },
    ],
  },
  {
    title: "Alert Center",
    icon: Bell,
    href: "/pricing/alerts",
    badge: 5,
  },
  {
    title: "Action Tracker",
    icon: CheckSquare,
    href: "/pricing/actions",
  },
  {
    title: "Reports",
    icon: FileText,
    href: "/pricing/reports",
  },
];

// Price Engine - pricing engine and scenario management
const priceEngineNav: NavItem[] = [
  {
    title: "Engine Overview",
    icon: LayoutDashboard,
    href: "/pricing/engine",
  },
  {
    title: "Data Sources",
    icon: Database,
    href: "/pricing/engine/data-sources",
  },
  {
    title: "Price Segments",
    icon: Layers,
    href: "/pricing/engine/segments",
  },
  {
    title: "Pricing Rules",
    icon: Sliders,
    href: "/pricing/engine/rules",
  },
  {
    title: "Recommendations",
    icon: Lightbulb,
    href: "/pricing/engine/recommendations",
    badge: 8,
  },
  {
    title: "Transparency",
    icon: Eye,
    href: "/pricing/engine/transparency",
  },
];

// Scenario Management
const scenarioManagementNav: NavItem[] = [
  {
    title: "Scenarios",
    icon: Layers,
    href: "/pricing/scenarios",
  },
  {
    title: "Forecasted Impact",
    icon: TrendingUp,
    href: "/pricing/scenarios/forecast",
  },
  {
    title: "Workflow Queue",
    icon: Workflow,
    href: "/pricing/scenarios/workflow",
    badge: 3,
  },
  {
    title: "Promo Planning",
    icon: Megaphone,
    href: "/pricing/scenarios/promo-planning",
  },
  {
    title: "Publication",
    icon: Send,
    href: "/pricing/scenarios/publish",
  },
];

// Promotion Engine - Trade Promotion Management (TPM) based on Periscope/Revionics patterns
const promotionEngineNav: NavItem[] = [
  {
    title: "Overview",
    icon: LayoutDashboard,
    href: "/promotions",
  },
  {
    title: "Data Collection",
    icon: Database,
    href: "/promotions/data",
    children: [
      { title: "Data Sources", icon: Database, href: "/promotions/data/sources" },
      { title: "Validation Rules", icon: FileCheck, href: "/promotions/data/validation" },
      { title: "Data Quality", icon: CheckSquare, href: "/promotions/data/quality" },
    ],
  },
  {
    title: "Strategic Analysis",
    icon: LineChart,
    href: "/promotions/analysis",
    children: [
      { title: "Macro Effectiveness", icon: BarChart3, href: "/promotions/analysis/effectiveness" },
      { title: "Investment Analysis", icon: Target, href: "/promotions/analysis/investment" },
      { title: "Opportunity Areas", icon: Lightbulb, href: "/promotions/analysis/opportunities" },
    ],
  },
  {
    title: "Budget Allocation",
    icon: Wallet,
    href: "/promotions/budget",
    children: [
      { title: "Budget Overview", icon: PieChart, href: "/promotions/budget/overview" },
      { title: "By Retailer/Brand", icon: GitBranch, href: "/promotions/budget/allocation" },
      { title: "Strategy Guidelines", icon: ClipboardList, href: "/promotions/budget/strategy" },
    ],
  },
  {
    title: "Optimize Promos",
    icon: Sparkles,
    href: "/promotions/optimize",
    children: [
      { title: "Promo Calendar", icon: CalendarDays, href: "/promotions/optimize/calendar" },
      { title: "Event Analysis", icon: BarChart3, href: "/promotions/optimize/events" },
      { title: "ROI Estimator", icon: TrendingUp, href: "/promotions/optimize/roi" },
    ],
  },
  {
    title: "Plan Promotions",
    icon: ClipboardList,
    href: "/promotions/plan",
    badge: 8,
    children: [
      { title: "Create Promotion", icon: Tag, href: "/promotions/plan/create" },
      { title: "Retailer Agreements", icon: ShoppingCart, href: "/promotions/plan/agreements" },
      { title: "Approval Workflow", icon: Workflow, href: "/promotions/plan/workflow" },
    ],
  },
];

interface NavItemComponentProps {
  item: NavItem;
  level?: number;
  workspaceId: string;
}

function NavItemComponent({ item, level = 0, workspaceId }: NavItemComponentProps) {
  const pathname = usePathname();
  const fullHref = item.href ? `/workspaces/${workspaceId}${item.href}` : "";

  const isActive = item.href ? pathname === fullHref || pathname.startsWith(fullHref + "/") : false;
  const hasActiveChild = item.children?.some((child) => {
    const childHref = child.href ? `/workspaces/${workspaceId}${child.href}` : "";
    return pathname === childHref || pathname.startsWith(childHref + "/") ||
      child.children?.some((subChild) => {
        const subChildHref = subChild.href ? `/workspaces/${workspaceId}${subChild.href}` : "";
        return pathname === subChildHref || pathname.startsWith(subChildHref + "/");
      });
  });

  const [isOpen, setIsOpen] = useState(hasActiveChild || isActive);
  const hasChildren = item.children && item.children.length > 0;
  const Icon = item.icon;

  const handleClick = () => {
    if (hasChildren) {
      setIsOpen(!isOpen);
    }
  };

  const content = (
    <>
      <Icon className={cn("h-4 w-4 shrink-0", level > 0 && "h-3.5 w-3.5")} />
      <span className="flex-1 truncate text-sm">{item.title}</span>
      {item.badge && (
        <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-medium text-white">
          {item.badge}
        </span>
      )}
      {hasChildren && (
        <span className="ml-auto">
          {isOpen ? (
            <ChevronDown className="h-3 w-3" />
          ) : (
            <ChevronRight className="h-3 w-3" />
          )}
        </span>
      )}
    </>
  );

  const baseClassName = cn(
    "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium transition-colors",
    "hover:bg-slate-100 dark:hover:bg-slate-800",
    isActive && "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    !isActive && "text-slate-600 dark:text-slate-400",
    level === 1 && "ml-4",
    level === 2 && "ml-8"
  );

  return (
    <div>
      {item.href && !hasChildren ? (
        <Link href={fullHref} className={baseClassName}>
          {content}
        </Link>
      ) : (
        <button onClick={handleClick} className={cn(baseClassName, "w-full")}>
          {content}
        </button>
      )}
      {hasChildren && isOpen && (
        <div className="mt-0.5 space-y-0.5">
          {item.children!.map((child) => (
            <NavItemComponent
              key={child.title}
              item={child}
              level={level + 1}
              workspaceId={workspaceId}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface NavSectionProps {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  items: NavItem[];
  workspaceId: string;
  defaultOpen?: boolean;
  iconBgColor?: string;
}

function NavSection({ title, icon: Icon, items, workspaceId, defaultOpen = false, iconBgColor = "bg-slate-600" }: NavSectionProps) {
  const pathname = usePathname();

  // Check if any item in this section is active
  const hasActiveItem = items.some((item) => {
    const fullHref = item.href ? `/workspaces/${workspaceId}${item.href}` : "";
    const isActive = item.href ? pathname === fullHref || pathname.startsWith(fullHref + "/") : false;
    const hasActiveChild = item.children?.some((child) => {
      const childHref = child.href ? `/workspaces/${workspaceId}${child.href}` : "";
      return pathname === childHref || pathname.startsWith(childHref + "/");
    });
    return isActive || hasActiveChild;
  });

  const [isOpen, setIsOpen] = useState(defaultOpen || hasActiveItem);

  return (
    <div className="mb-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center gap-2 px-2 py-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        <div className={cn("flex h-6 w-6 items-center justify-center rounded-md", iconBgColor)}>
          <Icon className="h-4 w-4 text-white" />
        </div>
        <span className="text-sm font-semibold text-slate-900 dark:text-white flex-1 text-left">
          {title}
        </span>
        {isOpen ? (
          <ChevronDown className="h-4 w-4 text-slate-400" />
        ) : (
          <ChevronRight className="h-4 w-4 text-slate-400" />
        )}
      </button>
      {isOpen && (
        <nav className="mt-1 space-y-0.5 pl-1">
          {items.map((item) => (
            <NavItemComponent
              key={item.title}
              item={item}
              workspaceId={workspaceId}
            />
          ))}
        </nav>
      )}
    </div>
  );
}

export function PricingNavigation() {
  const workspaceId = useWorkspaceId();

  return (
    <div className="space-y-1">
      {/* Price Diagnostics Section */}
      <NavSection
        title="Price Diagnostics"
        icon={PieChart}
        items={priceDiagnosticsNav}
        workspaceId={workspaceId}
        defaultOpen={true}
        iconBgColor="bg-blue-600"
      />

      {/* Price Engine Section */}
      <NavSection
        title="Price Setting Engine"
        icon={Calculator}
        items={priceEngineNav}
        workspaceId={workspaceId}
        defaultOpen={false}
        iconBgColor="bg-purple-600"
      />

      {/* Scenario Management Section */}
      <NavSection
        title="Scenario Management"
        icon={GitBranch}
        items={scenarioManagementNav}
        workspaceId={workspaceId}
        defaultOpen={false}
        iconBgColor="bg-green-600"
      />

      {/* Promotion Engine Section */}
      <NavSection
        title="Promotion Engine"
        icon={Tag}
        items={promotionEngineNav}
        workspaceId={workspaceId}
        defaultOpen={false}
        iconBgColor="bg-orange-600"
      />
    </div>
  );
}
