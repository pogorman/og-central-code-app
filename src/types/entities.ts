import type {
  TaskTypeValue,
  TaskStatusValue,
  TaskPriorityValue,
  IdeaCategoryValue,
} from "./option-sets";

export interface Account {
  accountid: string;
  name: string;
  revenue: number | null;
  numberofemployees: number | null;
  primarycontactid: string | null;
  _primarycontactid_value: string | null;
  _ownerid_value: string | null;
  "_ownerid_value@OData.Community.Display.V1.FormattedValue"?: string;
  "_primarycontactid_value@OData.Community.Display.V1.FormattedValue"?: string;
  createdon: string;
  modifiedon: string;
}

export interface AccountPayload {
  name: string;
  revenue?: number | null;
  numberofemployees?: number | null;
  "primarycontactid@odata.bind"?: string | null;
}

export interface Contact {
  contactid: string;
  fullname: string;
  firstname: string | null;
  lastname: string;
  jobtitle: string | null;
  emailaddress1: string | null;
  mobilephone: string | null;
  _parentcustomerid_value: string | null;
  "_parentcustomerid_value@OData.Community.Display.V1.FormattedValue"?: string;
  _ownerid_value: string | null;
  "_ownerid_value@OData.Community.Display.V1.FormattedValue"?: string;
  createdon: string;
  modifiedon: string;
}

export interface ContactPayload {
  firstname?: string | null;
  lastname: string;
  jobtitle?: string | null;
  emailaddress1?: string | null;
  mobilephone?: string | null;
  "parentcustomerid_account@odata.bind"?: string | null;
}

export interface ActionItem {
  tdvsp_actionitemid: string;
  tdvsp_name: string;
  tdvsp_date: string | null;
  tdvsp_description: string | null;
  tdvsp_tasktype: TaskTypeValue | null;
  tdvsp_taskstatus: TaskStatusValue | null;
  tdvsp_priority: TaskPriorityValue | null;
  _tdvsp_customer_value: string | null;
  "_tdvsp_customer_value@OData.Community.Display.V1.FormattedValue"?: string;
  _ownerid_value: string | null;
  "_ownerid_value@OData.Community.Display.V1.FormattedValue"?: string;
  statecode: number;
  createdon: string;
  modifiedon: string;
}

export interface ActionItemPayload {
  tdvsp_name: string;
  tdvsp_date?: string | null;
  tdvsp_description?: string | null;
  tdvsp_tasktype?: TaskTypeValue | null;
  tdvsp_taskstatus?: TaskStatusValue | null;
  tdvsp_priority?: TaskPriorityValue | null;
  "tdvsp_Customer@odata.bind"?: string | null;
}

export interface Project {
  tdvsp_projectid: string;
  tdvsp_name: string;
  tdvsp_description: string | null;
  _tdvsp_account_value: string | null;
  "_tdvsp_account_value@OData.Community.Display.V1.FormattedValue"?: string;
  _ownerid_value: string | null;
  "_ownerid_value@OData.Community.Display.V1.FormattedValue"?: string;
  statecode: number;
  createdon: string;
  modifiedon: string;
}

export interface ProjectPayload {
  tdvsp_name: string;
  tdvsp_description?: string | null;
  "tdvsp_Account@odata.bind"?: string | null;
}

export interface Idea {
  tdvsp_ideaid: string;
  tdvsp_name: string;
  tdvsp_description: string | null;
  tdvsp_category: IdeaCategoryValue | null;
  _tdvsp_account_value: string | null;
  "_tdvsp_account_value@OData.Community.Display.V1.FormattedValue"?: string;
  _tdvsp_contact_value: string | null;
  "_tdvsp_contact_value@OData.Community.Display.V1.FormattedValue"?: string;
  _ownerid_value: string | null;
  "_ownerid_value@OData.Community.Display.V1.FormattedValue"?: string;
  statecode: number;
  createdon: string;
  modifiedon: string;
}

export interface IdeaPayload {
  tdvsp_name: string;
  tdvsp_description?: string | null;
  tdvsp_category?: IdeaCategoryValue | null;
  "tdvsp_Account@odata.bind"?: string | null;
  "tdvsp_Contact@odata.bind"?: string | null;
}

export interface LookupOption {
  id: string;
  name: string;
}

export interface ODataCollection<T> {
  value: T[];
  "@odata.count"?: number;
  "@odata.nextLink"?: string;
}
