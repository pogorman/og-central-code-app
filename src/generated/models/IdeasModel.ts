/*!
 * Copyright (C) Microsoft Corporation. All rights reserved.
 * This file was manually created to match the SDK generated pattern.
 */

export const Ideastdvsp_category = {
  468510000: 'CopilotStudio',
  468510001: 'CanvasApps',
  468510002: 'ModelDrivenApps',
  468510003: 'PowerAutomate',
  468510004: 'PowerPages',
  468510005: 'Azure',
  468510006: 'AIGeneral',
  468510007: 'AppGeneral',
  468510008: 'Other'
} as const;
export type Ideastdvsp_category = keyof typeof Ideastdvsp_category;

export const Ideasstatecode = {
  0: 'Active',
  1: 'Inactive'
} as const;
export type Ideasstatecode = keyof typeof Ideasstatecode;

export const Ideasstatuscode = {
  1: 'Active',
  2: 'Inactive'
} as const;
export type Ideasstatuscode = keyof typeof Ideasstatuscode;

export interface IdeasBase {
  tdvsp_ideaid: string;
  tdvsp_name: string;
  tdvsp_description?: string;
  tdvsp_category?: Ideastdvsp_category;
  "tdvsp_Account@odata.bind"?: string;
  "tdvsp_Contact@odata.bind"?: string;
  statecode: Ideasstatecode;
  statuscode?: Ideasstatuscode;
  ownerid: string;
  owneridtype: string;
}

export interface Ideas extends IdeasBase {
  tdvsp_categoryname?: string;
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
  _tdvsp_contact_value?: string;
  tdvsp_contactname?: string;
  _ownerid_value?: string;
}
