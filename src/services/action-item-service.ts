import { dataverseClient } from "../dataverse-client";
import type {
  ActionItem,
  ActionItemPayload,
  ODataCollection,
} from "../types/entities";

const ENTITY_SET = "tdvsp_actionitems";

const SELECT_FIELDS = [
  "tdvsp_actionitemid",
  "tdvsp_name",
  "tdvsp_date",
  "tdvsp_description",
  "tdvsp_tasktype",
  "tdvsp_taskstatus",
  "tdvsp_priority",
  "_tdvsp_customer_value",
  "_ownerid_value",
  "statecode",
  "createdon",
  "modifiedon",
];

export const actionItemService = {
  async list(): Promise<ODataCollection<ActionItem>> {
    return dataverseClient.list<ActionItem>(ENTITY_SET, {
      select: SELECT_FIELDS,
      filter: "statecode eq 0",
      orderby: "tdvsp_date desc",
    });
  },

  async get(id: string): Promise<ActionItem> {
    return dataverseClient.get<ActionItem>(ENTITY_SET, id, SELECT_FIELDS);
  },

  async create(data: ActionItemPayload): Promise<ActionItem> {
    return dataverseClient.create<ActionItem>(
      ENTITY_SET,
      data as unknown as Record<string, unknown>
    );
  },

  async update(
    id: string,
    data: Partial<ActionItemPayload>
  ): Promise<void> {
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
