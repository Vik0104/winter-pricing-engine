import { Models } from "node-appwrite";

// Promotion Event Status
export enum PromoStatus {
  DRAFT = "DRAFT",
  PENDING_APPROVAL = "PENDING_APPROVAL",
  APPROVED = "APPROVED",
  ACTIVE = "ACTIVE",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

// Promotion Type
export enum PromoType {
  DISCOUNT = "DISCOUNT",
  BOGO = "BOGO",
  BUNDLE = "BUNDLE",
  LOYALTY = "LOYALTY",
  MARKDOWN = "MARKDOWN",
  TPR = "TPR", // Temporary Price Reduction
  DISPLAY = "DISPLAY",
  FEATURE = "FEATURE",
}

// Data Quality Status
export enum DataQualityStatus {
  VALID = "VALID",
  WARNING = "WARNING",
  ERROR = "ERROR",
  PENDING = "PENDING",
}

// Promotion Planning Types (Based on Periscope/Revionics patterns)
export interface PromoDataSource {
  id: string;
  name: string;
  type: "POS" | "SYNDICATED" | "INTERNAL" | "EXTERNAL";
  status: DataQualityStatus;
  lastUpdated: string;
  recordCount: number;
  validationErrors: number;
  coverage: number; // percentage
}

export interface DataValidationRule {
  id: string;
  name: string;
  field: string;
  ruleType: "required" | "range" | "format" | "consistency";
  threshold?: number;
  status: DataQualityStatus;
  errorCount: number;
  lastChecked: string;
}

export interface PromoEffectivenessMetric {
  id: string;
  promoId: string;
  promoName: string;
  retailer: string;
  brand: string;
  category: string;
  promoType: PromoType;
  startDate: string;
  endDate: string;
  baselineUnits: number;
  actualUnits: number;
  incrementalUnits: number;
  liftPercent: number;
  baselineRevenue: number;
  actualRevenue: number;
  incrementalRevenue: number;
  promoSpend: number;
  roi: number;
  efficiency: number; // ROI per dollar spent
  cannibalization: number;
  pullForward: number;
  stockOutRate: number;
}

export interface StrategicAnalysis {
  id: string;
  category: string;
  brand: string;
  totalPromoSpend: number;
  totalIncrementalRevenue: number;
  avgROI: number;
  promoFrequency: number;
  avgDiscountDepth: number;
  underInvestmentAreas: string[];
  overInvestmentAreas: string[];
  recommendations: string[];
}

export interface BudgetAllocation {
  id: string;
  category: string;
  brand: string;
  retailer: string;
  channel: string;
  currentBudget: number;
  recommendedBudget: number;
  variance: number;
  expectedROI: number;
  priority: "high" | "medium" | "low";
  rationale: string;
}

export interface PromoCalendarEvent {
  id: string;
  name: string;
  type: PromoType;
  status: PromoStatus;
  startDate: string;
  endDate: string;
  retailer: string;
  brands: string[];
  categories: string[];
  expectedLift: number;
  expectedROI: number;
  budget: number;
  format: string;
  mechanic: string;
}

export interface OptimizationScenario {
  id: string;
  name: string;
  description: string;
  status: "draft" | "analyzing" | "ready" | "applied";
  baselineROI: number;
  optimizedROI: number;
  improvement: number;
  constraints: OptimizationConstraint[];
  recommendations: PromoRecommendation[];
  createdAt: string;
  updatedAt: string;
}

export interface OptimizationConstraint {
  id: string;
  type: "budget" | "frequency" | "depth" | "timing" | "coverage";
  name: string;
  min?: number;
  max?: number;
  value?: string;
}

export interface PromoRecommendation {
  id: string;
  promoId?: string;
  action: "increase" | "decrease" | "maintain" | "eliminate" | "add";
  category: string;
  brand: string;
  retailer: string;
  currentValue: number;
  recommendedValue: number;
  expectedImpact: number;
  confidence: number;
  rationale: string;
}

export interface RetailerPromoAgreement {
  id: string;
  retailer: string;
  retailerId: string;
  effectiveDate: string;
  expiryDate: string;
  categories: string[];
  allowedPromoTypes: PromoType[];
  maxDiscountDepth: number;
  minMargin: number;
  coopFundingPercent: number;
  displayRequirements: string[];
  featureRequirements: string[];
  status: "active" | "pending" | "expired";
}

export interface PromoKPI {
  title: string;
  value: number;
  unit: string;
  change?: number;
  changeLabel?: string;
  trend?: "up" | "down" | "stable";
  trendPositive?: boolean;
}

// Workflow Types
export interface PromoWorkflowStep {
  id: string;
  name: string;
  status: "pending" | "in_progress" | "completed" | "rejected";
  assignee?: string;
  completedAt?: string;
  comments?: string;
}

export interface PromoApprovalWorkflow {
  promoId: string;
  currentStep: number;
  steps: PromoWorkflowStep[];
  submittedAt: string;
  submittedBy: string;
  status: "pending" | "approved" | "rejected";
}
