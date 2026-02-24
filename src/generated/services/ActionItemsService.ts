/*!
 * Copyright (C) Microsoft Corporation. All rights reserved.
 * This file was manually created to match the SDK generated pattern.
 */

import type { ActionItemsBase, ActionItems } from '../models/ActionItemsModel';
import type { IGetOptions, IGetAllOptions } from '../models/CommonModels';
import type { IOperationResult } from '@microsoft/power-apps/data';
import { dataSourcesInfo } from '../../../.power/schemas/appschemas/dataSourcesInfo';
import { getClient } from '@microsoft/power-apps/data';


export class ActionItemsService {
  private static readonly dataSourceName = 'tdvsp_actionitems';

  private static readonly client = getClient(dataSourcesInfo);

  public static async create(record: Omit<ActionItemsBase, 'tdvsp_actionitemid'>): Promise<IOperationResult<ActionItems>> {
    const result = await ActionItemsService.client.createRecordAsync<Omit<ActionItemsBase, 'tdvsp_actionitemid'>, ActionItems>(
      ActionItemsService.dataSourceName,
      record
    );
    return result;
  }

  public static async update(id: string, changedFields: Partial<Omit<ActionItemsBase, 'tdvsp_actionitemid'>>): Promise<IOperationResult<ActionItems>> {
    const result = await ActionItemsService.client.updateRecordAsync<Partial<Omit<ActionItemsBase, 'tdvsp_actionitemid'>>, ActionItems>(
      ActionItemsService.dataSourceName,
      id.toString(),
      changedFields
    );
    return result;
  }

  public static async delete(id: string): Promise<void> {
    await ActionItemsService.client.deleteRecordAsync(
      ActionItemsService.dataSourceName,
      id.toString());
  }

  public static async get(id: string, options?: IGetOptions): Promise<IOperationResult<ActionItems>> {
    const result = await ActionItemsService.client.retrieveRecordAsync<ActionItems>(
      ActionItemsService.dataSourceName,
      id.toString(),
      options
    );
    return result;
  }

  public static async getAll(options?: IGetAllOptions): Promise<IOperationResult<ActionItems[]>> {
    const result = await ActionItemsService.client.retrieveMultipleRecordsAsync<ActionItems>(
      ActionItemsService.dataSourceName,
      options
    );
    return result;
  }
}
