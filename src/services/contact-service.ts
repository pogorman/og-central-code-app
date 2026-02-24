import { ContactsService } from "../generated/services/ContactsService";
import type { Contacts } from "../generated/models/ContactsModel";
import type { LookupOption } from "../types/entities";

export const contactService = {
  async list() {
    const result = await ContactsService.getAll({
      orderBy: ["fullname asc"],
    });
    return { value: result.data ?? [] };
  },

  async get(id: string) {
    const result = await ContactsService.get(id);
    return result.data as Contacts;
  },

  async create(data: Record<string, unknown>) {
    const result = await ContactsService.create(
      data as Parameters<typeof ContactsService.create>[0]
    );
    return result.data as Contacts;
  },

  async update(id: string, data: Record<string, unknown>) {
    await ContactsService.update(id, data);
  },

  async remove(id: string) {
    await ContactsService.delete(id);
  },

  async search(query: string): Promise<LookupOption[]> {
    const result = await ContactsService.getAll({
      filter: `contains(fullname,'${query}')`,
      top: 25,
      orderBy: ["fullname asc"],
    });
    return (result.data ?? []).map((c: Contacts) => ({
      id: c.contactid,
      name: c.fullname ?? "",
    }));
  },
};
