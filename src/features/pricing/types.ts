// Pricing Engine Types

// Alert Types
export type AlertSeverity = "critical" | "warning" | "info";
export type AlertCategory = "discount" | "margin" | "regional" | "promo";
export type AlertStatus = "open" | "acknowledged" | "in_progress" | "resolved" | "dismissed";

export interface PricingAlert {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  category: AlertCategory;
  status: AlertStatus;
  metric: string;
  currentValue: number;
  threshold: number;
  trend: "up" | "down" | "stable";
  impact: number;
  impactUnit: string;
  createdAt: string;
  updatedAt: string;
  assigneeId?: string;
  assigneeName?: string;
  workspaceId: string;
  resolution?: string;
  resolvedAt?: string;
  relatedEntities?: {
    type: "product" | "retailer" | "region" | "channel" | "promotion";
    id: string;
    name: string;
  }[];
}

// Action Types
export type ActionPriority = "high" | "medium" | "low";
export type ActionStatus = "pending" | "in_progress" | "completed" | "cancelled";

export interface PricingAction {
  id: string;
  title: string;
  description: string;
  alertId?: string;
  priority: ActionPriority;
  status: ActionStatus;
  assigneeId?: string;
  assigneeName?: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  workspaceId: string;
  notes?: string;
  expectedImpact?: number;
  actualImpact?: number;
}

// Discount Analysis Types
export interface DiscountDataPoint {
  clientId: string;
  clientName: string;
  segment: string;
  channel: string;
  region: string;
  discount: number;
  sales: number;
  volume: number;
  period: string;
}

export interface DiscountVarianceData {
  data: DiscountDataPoint[];
  averageDiscount: number;
  variance: number;
  segmentSummary: Record<string, {
    avgDiscount: number;
    minDiscount: number;
    maxDiscount: number;
    clientCount: number;
    totalSales: number;
  }>;
}

export interface RetailerDiscountStats {
  retailer: string;
  retailerId: string;
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  marketShare: number;
  transactionCount: number;
}

// Channel Margin Types
export interface MarginDataPoint {
  period: string;
  sellIn: number;
  sellOut: number;
  margin: number;
  marginPercent: number;
  volume: number;
}

export interface ChannelMarginData {
  channel: string;
  channelId: string;
  product: string;
  productId: string;
  data: MarginDataPoint[];
  avgMargin: number;
  marginTrend: number;
  gapVariance: number;
}

export interface ChannelComparison {
  channel: string;
  avgSellIn: number;
  avgSellOut: number;
  avgMargin: number;
  marginPercent: number;
  volume: number;
  volumeShare: number;
}

// Regional Pricing Types
export interface RegionalPriceData {
  region: string;
  regionId: string;
  brand: string;
  brandId: string;
  priceIndex: number;
  avgPrice: number;
  volume: number;
  variance: number;
}

export interface RegionComparison {
  region: string;
  brands: {
    brand: string;
    priceIndex: number;
    avgPrice: number;
  }[];
  totalVolume: number;
}

// Promotion Types
export type PromoType = "discount" | "bogo" | "bundle" | "loyalty" | "seasonal";
export type PromoStatus = "draft" | "planned" | "active" | "completed" | "cancelled";

export interface Promotion {
  id: string;
  name: string;
  description: string;
  type: PromoType;
  status: PromoStatus;
  startDate: string;
  endDate: string;
  products: {
    productId: string;
    productName: string;
    discountPercent?: number;
    promoPrice?: number;
  }[];
  channels: string[];
  regions: string[];
  targetSalesLift: number;
  actualSalesLift?: number;
  budget: number;
  actualSpend?: number;
  roi?: number;
  workspaceId: string;
  createdAt: string;
  updatedAt: string;
}

export interface PromoEffectiveness {
  promoId: string;
  promoName: string;
  type: PromoType;
  period: string;
  baselineSales: number;
  promoSales: number;
  incrementalSales: number;
  salesLift: number;
  spend: number;
  roi: number;
  cannibalization: number;
}

// KPI Types
export interface KPIMetric {
  id: string;
  title: string;
  value: number;
  unit: string;
  change: number;
  changeLabel: string;
  trend: "up" | "down" | "stable";
  trendPositive: boolean;
  category: string;
}

// Filter Types
export interface PricingFilters {
  dateRange: {
    start: string;
    end: string;
  };
  channels: string[];
  regions: string[];
  products: string[];
  retailers: string[];
  segments: string[];
}

// Report Types
export type ReportType = "discount" | "margin" | "regional" | "promo" | "comprehensive";
export type ReportFormat = "pdf" | "excel" | "csv";

export interface ReportConfig {
  id: string;
  name: string;
  type: ReportType;
  filters: PricingFilters;
  sections: string[];
  schedule?: {
    frequency: "daily" | "weekly" | "monthly";
    recipients: string[];
  };
  workspaceId: string;
  createdAt: string;
  updatedAt: string;
}

// Master Data Types
export interface Product {
  id: string;
  name: string;
  sku: string;
  brand: string;
  category: string;
  subcategory: string;
  basePrice: number;
  unit: string;
}

export interface Retailer {
  id: string;
  name: string;
  segment: string;
  channel: string;
  region: string;
  marketShare: number;
}

export interface Channel {
  id: string;
  name: string;
  type: "modern_trade" | "traditional" | "ecommerce" | "wholesale";
}

export interface Region {
  id: string;
  name: string;
  country: string;
  zone: string;
}

// ============================================
// PRICE SETTING ENGINE TYPES
// ============================================

// Data Source Types
export type DataSourceType = "system" | "client_template" | "external";
export type DataSourceStatus = "active" | "inactive" | "error" | "syncing";

export interface DataSource {
  id: string;
  name: string;
  type: DataSourceType;
  status: DataSourceStatus;
  lastSyncAt: string;
  recordCount: number;
  category: string;
  description: string;
  refreshFrequency: "realtime" | "hourly" | "daily" | "weekly" | "manual";
}

// Price Segment Types
export type SegmentationCriteria =
  | "product"
  | "channel"
  | "channel_density"
  | "economics"
  | "geography"
  | "customer_tier"
  | "seasonality";

export interface PriceSegment {
  id: string;
  name: string;
  description: string;
  criteria: SegmentationCriteria[];
  attributes: Record<string, string | number | boolean>;
  productCount: number;
  skuCount: number;
  revenueShare: number;
  marginContribution: number;
  avgElasticity: number;
  competitivePosition: "leader" | "parity" | "follower";
  dynamicScore: number;
  lastUpdated: string;
  workspaceId: string;
}

export interface SegmentCluster {
  id: string;
  name: string;
  segments: string[];
  clusteringMethod: "kmeans" | "hierarchical" | "dbscan";
  silhouetteScore: number;
  characteristics: {
    attribute: string;
    avgValue: number;
    importance: number;
  }[];
}

// Pricing Rule Types
export type RuleType =
  | "margin_floor"
  | "margin_ceiling"
  | "competitive_index"
  | "elasticity_based"
  | "cost_plus"
  | "value_based"
  | "promotional"
  | "seasonal";

export type RulePriority = 1 | 2 | 3 | 4 | 5;
export type RuleStatus = "active" | "draft" | "disabled" | "expired";

export interface PricingRule {
  id: string;
  name: string;
  description: string;
  type: RuleType;
  priority: RulePriority;
  status: RuleStatus;
  conditions: RuleCondition[];
  actions: RuleAction[];
  applicableSegments: string[];
  applicableProducts: string[];
  applicableChannels: string[];
  applicableRegions: string[];
  effectiveFrom: string;
  effectiveTo?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  workspaceId: string;
}

export interface RuleCondition {
  field: string;
  operator: "eq" | "neq" | "gt" | "gte" | "lt" | "lte" | "between" | "in";
  value: number | string | number[] | string[];
  logicalOperator?: "AND" | "OR";
}

export interface RuleAction {
  type: "set_price" | "adjust_price" | "set_margin" | "apply_index";
  method: "absolute" | "percentage" | "formula";
  value: number | string;
  constraints?: {
    minPrice?: number;
    maxPrice?: number;
    minMargin?: number;
    maxDiscount?: number;
  };
}

// Price Recommendation Types
export type RecommendationStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "modified"
  | "published";

export type RecommendationConfidence = "high" | "medium" | "low";

export interface PriceRecommendation {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  segmentId: string;
  segmentName: string;
  channel: string;
  region: string;
  currentPrice: number;
  recommendedPrice: number;
  priceChange: number;
  priceChangePercent: number;
  currentMargin: number;
  projectedMargin: number;
  marginChange: number;
  confidence: RecommendationConfidence;
  status: RecommendationStatus;
  drivers: RecommendationDriver[];
  rulesApplied: string[];
  elasticityImpact: number;
  volumeImpact: number;
  revenueImpact: number;
  competitorContext: {
    competitorName: string;
    competitorPrice: number;
    priceIndex: number;
  }[];
  historicalContext: {
    period: string;
    price: number;
    volume: number;
    margin: number;
  }[];
  flagAlerts: string[];
  createdAt: string;
  updatedAt: string;
  workspaceId: string;
}

export interface RecommendationDriver {
  factor: string;
  contribution: number;
  direction: "increase" | "decrease" | "maintain";
  description: string;
}

// ============================================
// SCENARIO MANAGEMENT TYPES
// ============================================

// Scenario Types
export type ScenarioType = "baseline" | "optimistic" | "pessimistic" | "custom";
export type ScenarioStatus = "draft" | "analysis" | "review" | "approved" | "archived";

export interface Scenario {
  id: string;
  name: string;
  description: string;
  type: ScenarioType;
  status: ScenarioStatus;
  baselineScenarioId?: string;
  assumptions: ScenarioAssumption[];
  priceChanges: ScenarioPriceChange[];
  projectedMetrics: ScenarioMetrics;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  workspaceId: string;
}

export interface ScenarioAssumption {
  id: string;
  category: "market" | "cost" | "competition" | "demand" | "regulatory";
  name: string;
  baselineValue: number;
  scenarioValue: number;
  unit: string;
  impact: "high" | "medium" | "low";
}

export interface ScenarioPriceChange {
  productId: string;
  productName: string;
  segmentId: string;
  channel: string;
  currentPrice: number;
  proposedPrice: number;
  changePercent: number;
  effectiveDate: string;
}

export interface ScenarioMetrics {
  totalRevenue: number;
  revenueChange: number;
  revenueChangePercent: number;
  totalVolume: number;
  volumeChange: number;
  volumeChangePercent: number;
  avgMargin: number;
  marginChange: number;
  grossProfit: number;
  grossProfitChange: number;
  marketShareImpact: number;
}

// Scenario Comparison
export interface ScenarioComparison {
  scenarios: {
    id: string;
    name: string;
    type: ScenarioType;
    metrics: ScenarioMetrics;
  }[];
  comparisonPeriod: {
    start: string;
    end: string;
  };
  keyDifferences: {
    metric: string;
    values: { scenarioId: string; value: number }[];
    winner: string;
  }[];
}

// Forecasted Impact
export interface ForecastedImpact {
  scenarioId: string;
  period: string;
  projections: {
    metric: string;
    baseline: number;
    projected: number;
    change: number;
    confidence: number;
  }[];
  riskFactors: {
    factor: string;
    probability: number;
    impact: number;
    mitigation: string;
  }[];
  sensitivityAnalysis: {
    variable: string;
    lowCase: number;
    baseCase: number;
    highCase: number;
  }[];
}

// Workflow Approval Types
export type ApprovalStageType =
  | "proposal"
  | "analyst_review"
  | "manager_approval"
  | "director_approval"
  | "publication";

export type ApprovalStatus =
  | "pending"
  | "in_review"
  | "approved"
  | "rejected"
  | "returned"
  | "skipped";

export interface WorkflowApproval {
  id: string;
  scenarioId?: string;
  recommendationIds: string[];
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  currentStage: ApprovalStageType;
  stages: ApprovalStage[];
  totalPriceChanges: number;
  affectedProducts: number;
  affectedRegions: string[];
  affectedChannels: string[];
  estimatedRevenueImpact: number;
  estimatedMarginImpact: number;
  flaggedItems: number;
  submittedBy: string;
  submittedAt: string;
  dueDate?: string;
  completedAt?: string;
  workspaceId: string;
}

export interface ApprovalStage {
  id: string;
  type: ApprovalStageType;
  name: string;
  status: ApprovalStatus;
  assignees: ApprovalAssignee[];
  requiredApprovals: number;
  currentApprovals: number;
  comments: ApprovalComment[];
  modifications: PriceModification[];
  startedAt?: string;
  completedAt?: string;
  slaHours?: number;
}

export interface ApprovalAssignee {
  userId: string;
  userName: string;
  role: string;
  decision?: "approved" | "rejected" | "returned";
  decidedAt?: string;
  comment?: string;
}

export interface ApprovalComment {
  id: string;
  userId: string;
  userName: string;
  comment: string;
  attachments?: string[];
  createdAt: string;
}

export interface PriceModification {
  recommendationId: string;
  originalPrice: number;
  modifiedPrice: number;
  reason: string;
  modifiedBy: string;
  modifiedAt: string;
}

// Publication Types
export type PublicationType = "immediate" | "scheduled";
export type PublicationFormat = "erp" | "pos" | "ecommerce" | "catalog" | "csv" | "api";
export type PublicationStatus = "pending" | "processing" | "completed" | "failed" | "cancelled";

export interface PricePublication {
  id: string;
  workflowApprovalId: string;
  type: PublicationType;
  scheduledAt?: string;
  format: PublicationFormat;
  destination: string;
  status: PublicationStatus;
  priceRecords: number;
  processedRecords: number;
  failedRecords: number;
  errorLog?: string[];
  publishedBy: string;
  publishedAt?: string;
  completedAt?: string;
  workspaceId: string;
}

// Promo Planning Extension
export interface PromoScenario {
  id: string;
  promoId: string;
  scenarioName: string;
  discountVariant: number;
  projectedLift: number;
  projectedROI: number;
  projectedCannibalization: number;
  optimalTiming: {
    startDate: string;
    endDate: string;
    reasoning: string;
  };
}
