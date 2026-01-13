import { Models } from "node-appwrite";

// export enum TaskStatus {
//   BACKLOG = "BACKLOG",
//   TODO = "TODO",
//   IN_PROGRESS = "IN_PROGRESS",
//   IN_REVIEW = "IN_REVIEW",
//   DONE = "DONE"
// };

export type Input = Models.Document & {
  id: string;
  trigger: string;
  primaryKey: string;
  sqlQuery: string;
  alertCondition: string;
  howManyIncidents: string;
  incidentTitle: string;
  incidentType: string;
  teamAlert: string;
  personAssigned: string;
  escalateIncident: string;
  resolveIncident: string;
 
};
