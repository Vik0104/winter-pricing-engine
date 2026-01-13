import { z } from "zod";
export const createInputSchema = z.object({
  primaryKey: z.string().optional(),
  sqlQuery: z.string().optional(),
  alertCondition: z.string().optional(),
   howManyIncidents: z.string().optional(),
  incidentTitle: z.string().optional()  ,
  incidentType: z.string().optional(),
  teamAlert: z.string().optional(),
  personAssigned: z.string().optional(),
  escalateIncident: z.string().optional(),
  resolveIncident: z.string().optional(),
  days: z.string().optional(),
});

export const inputSchema = z.object({
  primaryKey: z.string(),
  sqlQuery: z.string(),
  alertCondition: z.string().optional(),
   howManyIncidents: z.string(),
  incidentTitle: z.string(),
  incidentType: z.string(),
  teamAlert: z.string(),
  personAssigned: z.string(),
  escalateIncident: z.string(),
  resolveIncident: z.string(),
  days: z.string(),
});
