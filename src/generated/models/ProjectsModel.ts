/*!
 * Copyright (C) Microsoft Corporation. All rights reserved.
 * This file was manually created to match the SDK generated pattern.
 */

export const Projectsstatecode = {
  0: 'Active',
  1: 'Inactive'
} as const;
export type Projectsstatecode = keyof typeof Projectsstatecode;

export const Projectsstatuscode = {
  1: 'Active',
  2: 'Inactive'
} as const;
export type Projectsstatuscode = keyof typeof Projectsstatuscode;

export interface ProjectsBase {
  tdvsp_projectid: string;
  tdvsp_name: string;
  tdvsp_description?: string;
  "tdvsp_Account@odata.bind"?: string;
  statecode: Projectsstatecode;
  statuscode?: Projectsstatuscode;
  ownerid: string;
  owneridtype: string;
}

export interface Projects extends ProjectsBase {
  statecodename?: string;
  statuscodename?: string;
  owneridname: string;
  owneridyominame: string;
  createdby?: object;
  _createdby_value?: string;
  createdon?: string;
  createdbyname?: string;
  modifiedby?: object;
  _modifiedby_value?: string;
  modifiedon?: string;
  modifiedbyname?: string;
  _tdvsp_account_value?: string;
  tdvsp_accountname?: string;
  _ownerid_value?: string;
}
