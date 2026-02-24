import { dataverseClient } from "../dataverse-client";
import type {
  Account,
  AccountPayload,
  ODataCollection,
  LookupOption,
} from "../types/entities";

const ENTITY_SET = "accounts";

const SELECT_FIELDS = [
  "accountid",
  "name",
  "revenue",
  "numberofemployees",
  "_primarycontactid_value",
  "_ownerid_value",
  "createdon",
  "modifiedon",
];

export const accountService = {
  async list(): Promise<ODataCollection<Account>> {
    return dataverseClient.list<Account>(ENTITY_SET, {
      select: SELECT_FIELDS,
      orderby: "name asc",
    });
  },

  async get(id: string): Promise<Account> {
    return dataverseClient.get<Account>(ENTITY_SET, id, SELECT_FIELDS);
  },

  async create(data: AccountPayload): Promise<Account> {
    return dataverseClient.create<Account>(
      ENTITY_SET,
      data as unknown as Record<string, unknown>
    );
  },

  async update(id: string, data: Partial<AccountPayload>): Promise<void> {
    return dataverseClient.update(
      ENTITY_SET,
      id,
      data as unknown as Record<string, unknown>
    );
  },

  async remove(id: string): Promise<void> {
    return dataverseClient.remove(ENTITY_SET, id);
  },

  async search(query: string): Promise<LookupOption[]> {
    const result = await dataverseClient.list<Account>(ENTITY_SET, {
      select: ["accountid", "name"],
      filter: `contains(name,'${query}')`,
      top: 25,
      orderby: "name asc",
    });
    return result.value.map((a) => ({ id: a.accountid, name: a.name }));
  },
};
