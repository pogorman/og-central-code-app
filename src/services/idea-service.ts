import { dataverseClient } from "../dataverse-client";
import type {
  Idea,
  IdeaPayload,
  ODataCollection,
} from "../types/entities";

const ENTITY_SET = "tdvsp_ideas";

const SELECT_FIELDS = [
  "tdvsp_ideaid",
  "tdvsp_name",
  "tdvsp_description",
  "tdvsp_category",
  "_tdvsp_account_value",
  "_tdvsp_contact_value",
  "_ownerid_value",
  "statecode",
  "createdon",
  "modifiedon",
];

export const ideaService = {
  async list(): Promise<ODataCollection<Idea>> {
    return dataverseClient.list<Idea>(ENTITY_SET, {
      select: SELECT_FIELDS,
      filter: "statecode eq 0",
      orderby: "tdvsp_name asc",
    });
  },

  async get(id: string): Promise<Idea> {
    return dataverseClient.get<Idea>(ENTITY_SET, id, SELECT_FIELDS);
  },

  async create(data: IdeaPayload): Promise<Idea> {
    return dataverseClient.create<Idea>(
      ENTITY_SET,
      data as unknown as Record<string, unknown>
    );
  },

  async update(id: string, data: Partial<IdeaPayload>): Promise<void> {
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
