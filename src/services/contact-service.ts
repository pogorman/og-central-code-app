import { dataverseClient } from "../dataverse-client";
import type {
  Contact,
  ContactPayload,
  ODataCollection,
  LookupOption,
} from "../types/entities";

const ENTITY_SET = "contacts";

const SELECT_FIELDS = [
  "contactid",
  "fullname",
  "firstname",
  "lastname",
  "jobtitle",
  "emailaddress1",
  "mobilephone",
  "_parentcustomerid_value",
  "_ownerid_value",
  "createdon",
  "modifiedon",
];

export const contactService = {
  async list(): Promise<ODataCollection<Contact>> {
    return dataverseClient.list<Contact>(ENTITY_SET, {
      select: SELECT_FIELDS,
      orderby: "fullname asc",
    });
  },

  async get(id: string): Promise<Contact> {
    return dataverseClient.get<Contact>(ENTITY_SET, id, SELECT_FIELDS);
  },

  async create(data: ContactPayload): Promise<Contact> {
    return dataverseClient.create<Contact>(
      ENTITY_SET,
      data as unknown as Record<string, unknown>
    );
  },

  async update(id: string, data: Partial<ContactPayload>): Promise<void> {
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
    const result = await dataverseClient.list<Contact>(ENTITY_SET, {
      select: ["contactid", "fullname"],
      filter: `contains(fullname,'${query}')`,
      top: 25,
      orderby: "fullname asc",
    });
    return result.value.map((c) => ({ id: c.contactid, name: c.fullname }));
  },
};
