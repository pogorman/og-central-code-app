/*!
 * Copyright (C) Microsoft Corporation. All rights reserved.
 * This file was manually created to match the SDK generated pattern.
 */

export const ActionItemstdvsp_tasktype = {
  468510000: 'Personal',
  468510001: 'Work'
} as const;
export type ActionItemstdvsp_tasktype = keyof typeof ActionItemstdvsp_tasktype;

export const ActionItemstdvsp_taskstatus = {
  468510000: 'Recognized_Pondering',
  468510001: 'InProgress',
  468510002: 'PendingCommunication',
  468510003: 'OnHold',
  468510004: 'WrappingUp',
  468510005: 'Complete'
} as const;
export type ActionItemstdvsp_taskstatus = keyof typeof ActionItemstdvsp_taskstatus;

export const ActionItemstdvsp_priority = {
  468510000: 'Low',
  468510001: 'Eh',
  468510002: 'TopPriority',
  468510003: 'High'
} as const;
export type ActionItemstdvsp_priority = keyof typeof ActionItemstdvsp_priority;

export const ActionItemsstatecode = {
  0: 'Active',
  1: 'Inactive'
} as const;
export type ActionItemsstatecode = keyof typeof ActionItemsstatecode;

export const ActionItemsstatuscode = {
  1: 'Active',
  2: 'Inactive'
} as const;
export type ActionItemsstatuscode = keyof typeof ActionItemsstatuscode;

export interface ActionItemsBase {
  tdvsp_actionitemid: string;
  tdvsp_name: string;
  tdvsp_date?: string;
  tdvsp_description?: string;
  tdvsp_tasktype?: ActionItemstdvsp_tasktype;
  tdvsp_taskstatus?: ActionItemstdvsp_taskstatus;
  tdvsp_priority?: ActionItemstdvsp_priority;
  "tdvsp_Customer@odata.bind"?: string;
  statecode: ActionItemsstatecode;
  statuscode?: ActionItemsstatuscode;
  ownerid: string;
  owneridtype: string;
}

export interface ActionItems extends ActionItemsBase {
  tdvsp_tasktypename?: string;
  tdvsp_taskstatusname?: string;
  tdvsp_priorityname?: string;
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
  _tdvsp_customer_value?: string;
  tdvsp_customername?: string;
  _ownerid_value?: string;
}
