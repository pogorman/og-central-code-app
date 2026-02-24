/*!
 * Copyright (C) Microsoft Corporation. All rights reserved.
 * This file was manually created to match the SDK generated pattern.
 */

import type { ProjectsBase, Projects } from '../models/ProjectsModel';
import type { IGetOptions, IGetAllOptions } from '../models/CommonModels';
import type { IOperationResult } from '@microsoft/power-apps/data';
import { dataSourcesInfo } from '../../../.power/schemas/appschemas/dataSourcesInfo';
import { getClient } from '@microsoft/power-apps/data';


export class ProjectsService {
  private static readonly dataSourceName = 'tdvsp_projects';

  private static readonly client = getClient(dataSourcesInfo);

  public static async create(record: Omit<ProjectsBase, 'tdvsp_projectid'>): Promise<IOperationResult<Projects>> {
    const result = await ProjectsService.client.createRecordAsync<Omit<ProjectsBase, 'tdvsp_projectid'>, Projects>(
      ProjectsService.dataSourceName,
      record
    );
    return result;
  }

  public static async update(id: string, changedFields: Partial<Omit<ProjectsBase, 'tdvsp_projectid'>>): Promise<IOperationResult<Projects>> {
    const result = await ProjectsService.client.updateRecordAsync<Partial<Omit<ProjectsBase, 'tdvsp_projectid'>>, Projects>(
      ProjectsService.dataSourceName,
      id.toString(),
      changedFields
    );
    return result;
  }

  public static async delete(id: string): Promise<void> {
    await ProjectsService.client.deleteRecordAsync(
      ProjectsService.dataSourceName,
      id.toString());
  }

  public static async get(id: string, options?: IGetOptions): Promise<IOperationResult<Projects>> {
    const result = await ProjectsService.client.retrieveRecordAsync<Projects>(
      ProjectsService.dataSourceName,
      id.toString(),
      options
    );
    return result;
  }

  public static async getAll(options?: IGetAllOptions): Promise<IOperationResult<Projects[]>> {
    const result = await ProjectsService.client.retrieveMultipleRecordsAsync<Projects>(
      ProjectsService.dataSourceName,
      options
    );
    return result;
  }
}
