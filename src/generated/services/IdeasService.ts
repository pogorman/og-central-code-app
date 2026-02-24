/*!
 * Copyright (C) Microsoft Corporation. All rights reserved.
 * This file was manually created to match the SDK generated pattern.
 */

import type { IdeasBase, Ideas } from '../models/IdeasModel';
import type { IGetOptions, IGetAllOptions } from '../models/CommonModels';
import type { IOperationResult } from '@microsoft/power-apps/data';
import { dataSourcesInfo } from '../../../.power/schemas/appschemas/dataSourcesInfo';
import { getClient } from '@microsoft/power-apps/data';


export class IdeasService {
  private static readonly dataSourceName = 'tdvsp_ideas';

  private static readonly client = getClient(dataSourcesInfo);

  public static async create(record: Omit<IdeasBase, 'tdvsp_ideaid'>): Promise<IOperationResult<Ideas>> {
    const result = await IdeasService.client.createRecordAsync<Omit<IdeasBase, 'tdvsp_ideaid'>, Ideas>(
      IdeasService.dataSourceName,
      record
    );
    return result;
  }

  public static async update(id: string, changedFields: Partial<Omit<IdeasBase, 'tdvsp_ideaid'>>): Promise<IOperationResult<Ideas>> {
    const result = await IdeasService.client.updateRecordAsync<Partial<Omit<IdeasBase, 'tdvsp_ideaid'>>, Ideas>(
      IdeasService.dataSourceName,
      id.toString(),
      changedFields
    );
    return result;
  }

  public static async delete(id: string): Promise<void> {
    await IdeasService.client.deleteRecordAsync(
      IdeasService.dataSourceName,
      id.toString());
  }

  public static async get(id: string, options?: IGetOptions): Promise<IOperationResult<Ideas>> {
    const result = await IdeasService.client.retrieveRecordAsync<Ideas>(
      IdeasService.dataSourceName,
      id.toString(),
      options
    );
    return result;
  }

  public static async getAll(options?: IGetAllOptions): Promise<IOperationResult<Ideas[]>> {
    const result = await IdeasService.client.retrieveMultipleRecordsAsync<Ideas>(
      IdeasService.dataSourceName,
      options
    );
    return result;
  }
}
