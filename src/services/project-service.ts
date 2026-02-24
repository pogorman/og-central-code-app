import { dataverseClient } from "../dataverse-client";
import type {
  Project,
  ProjectPayload,
  ODataCollection,
} from "../types/entities";

const ENTITY_SET = "tdvsp_projects";

const SELECT_FIELDS = [
  "tdvsp_projectid",
  "tdvsp_name",
  "tdvsp_description",
  "_tdvsp_account_value",
  "_ownerid_value",
  "statecode",
  "createdon",
  "modifiedon",
];

export const projectService = {
  async list(): Promise<ODataCollection<Project>> {
    return dataverseClient.list<Project>(ENTITY_SET, {
      select: SELECT_FIELDS,
      filter: "statecode eq 0",
      orderby: "createdon desc",
    });
  },

  async get(id: string): Promise<Project> {
    return dataverseClient.get<Project>(ENTITY_SET, id, SELECT_FIELDS);
  },

  async create(data: ProjectPayload): Promise<Project> {
    return dataverseClient.create<Project>(
      ENTITY_SET,
      data as unknown as Record<string, unknown>
    );
  },

  async update(id: string, data: Partial<ProjectPayload>): Promise<void> {
    return dataverseClient.update(
      ENTITY_SET,
      id,
      data as unknown as Record<string, unknown>
    );
  },

  async remove(id: string): Promise<void> {
    return dataverseClient.remove(ENTITY_SET, id);
  },
};
