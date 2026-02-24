import type { Accounts } from "../generated/models/AccountsModel";
import type { Contacts } from "../generated/models/ContactsModel";
import type { ActionItems } from "../generated/models/ActionItemsModel";
import type { Projects } from "../generated/models/ProjectsModel";
import type { Ideas } from "../generated/models/IdeasModel";

// Re-export SDK-generated types
export type Account = Accounts;
export type Contact = Contacts;
export type ActionItem = ActionItems;
export type Project = Projects;
export type Idea = Ideas;

export interface LookupOption {
  id: string;
  name: string;
}
