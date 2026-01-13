import { z } from "zod";

// Alert Schemas
export const alertSeveritySchema = z.enum(["critical", "warning", "info"]);
export const alertCategorySchema = z.enum(["discount", "margin", "regional", "promo"]);
export const alertStatusSchema = z.enum(["open", "acknowledged", "in_progress", "resolved", "dismissed"]);

export const createAlertSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  severity: alertSeveritySchema,
  category: alertCategorySchema,
  metric: z.string(),
  currentValue: z.number(),
  threshold: z.number(),
  trend: z.enum(["up", "down", "stable"]),
  impact: z.number().optional(),
  impactUnit: z.string().optional(),
  workspaceId: z.string(),
});

export const updateAlertSchema = z.object({
  status: alertStatusSchema.optional(),
  assigneeId: z.string().optional(),
  resolution: z.string().optional(),
});

// Action Schemas
export const actionPrioritySchema = z.enum(["high", "medium", "low"]);
export const actionStatusSchema = z.enum(["pending", "in_progress", "completed", "cancelled"]);

export const createActionSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  alertId: z.string().optional(),
  priority: actionPrioritySchema,
  assigneeId: z.string().optional(),
  dueDate: z.string().optional(),
  workspaceId: z.string(),
  expectedImpact: z.number().optional(),
});

export const updateActionSchema = z.object({
  status: actionStatusSchema.optional(),
  assigneeId: z.string().optional(),
  dueDate: z.string().optional(),
  notes: z.string().optional(),
  actualImpact: z.number().optional(),
});

// Promotion Schemas
export const promoTypeSchema = z.enum(["discount", "bogo", "bundle", "loyalty", "seasonal"]);
export const promoStatusSchema = z.enum(["draft", "planned", "active", "completed", "cancelled"]);

export const createPromotionSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  type: promoTypeSchema,
  startDate: z.string(),
  endDate: z.string(),
  products: z.array(z.object({
    productId: z.string(),
    productName: z.string(),
    discountPercent: z.number().optional(),
    promoPrice: z.number().optional(),
  })),
  channels: z.array(z.string()),
  regions: z.array(z.string()),
  targetSalesLift: z.number(),
  budget: z.number(),
  workspaceId: z.string(),
});

export const updatePromotionSchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  status: promoStatusSchema.optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  products: z.array(z.object({
    productId: z.string(),
    productName: z.string(),
    discountPercent: z.number().optional(),
    promoPrice: z.number().optional(),
  })).optional(),
  channels: z.array(z.string()).optional(),
  regions: z.array(z.string()).optional(),
  targetSalesLift: z.number().optional(),
  actualSalesLift: z.number().optional(),
  budget: z.number().optional(),
  actualSpend: z.number().optional(),
});

// Filter Schemas
export const pricingFiltersSchema = z.object({
  dateRange: z.object({
    start: z.string(),
    end: z.string(),
  }).optional(),
  channels: z.array(z.string()).optional(),
  regions: z.array(z.string()).optional(),
  products: z.array(z.string()).optional(),
  retailers: z.array(z.string()).optional(),
  segments: z.array(z.string()).optional(),
});

// Report Schemas
export const reportTypeSchema = z.enum(["discount", "margin", "regional", "promo", "comprehensive"]);
export const reportFormatSchema = z.enum(["pdf", "excel", "csv"]);

export const createReportSchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: reportTypeSchema,
  filters: pricingFiltersSchema,
  sections: z.array(z.string()),
  schedule: z.object({
    frequency: z.enum(["daily", "weekly", "monthly"]),
    recipients: z.array(z.string().email()),
  }).optional(),
  workspaceId: z.string(),
});

// Query Parameter Schemas
export const discountQuerySchema = z.object({
  workspaceId: z.string(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  channel: z.string().optional(),
  region: z.string().optional(),
  segment: z.string().optional(),
  product: z.string().optional(),
});

export const channelMarginQuerySchema = z.object({
  workspaceId: z.string(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  channel: z.string().optional(),
  product: z.string().optional(),
  granularity: z.enum(["daily", "weekly", "monthly"]).optional(),
});

export const regionalPricingQuerySchema = z.object({
  workspaceId: z.string(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  baseRegion: z.string().optional(),
  brand: z.string().optional(),
});

export const promotionQuerySchema = z.object({
  workspaceId: z.string(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  type: promoTypeSchema.optional(),
  status: promoStatusSchema.optional(),
  channel: z.string().optional(),
  region: z.string().optional(),
});

export const alertQuerySchema = z.object({
  workspaceId: z.string(),
  severity: alertSeveritySchema.optional(),
  category: alertCategorySchema.optional(),
  status: alertStatusSchema.optional(),
  assigneeId: z.string().optional(),
});

export const actionQuerySchema = z.object({
  workspaceId: z.string(),
  status: actionStatusSchema.optional(),
  priority: actionPrioritySchema.optional(),
  assigneeId: z.string().optional(),
  alertId: z.string().optional(),
});
