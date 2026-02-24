import { AccountsService } from "../generated/services/AccountsService";
import type { Accounts } from "../generated/models/AccountsModel";
import type { LookupOption } from "../types/entities";

export const accountService = {
  async list() {
    const result = await AccountsService.getAll({
      orderBy: ["name asc"],
    });
    return { value: result.data ?? [] };
  },

  async get(id: string) {
    const result = await AccountsService.get(id);
    return result.data as Accounts;
  },

  async create(data: Record<string, unknown>) {
    const result = await AccountsService.create(
      data as Parameters<typeof AccountsService.create>[0]
    );
    return result.data as Accounts;
  },

  async update(id: string, data: Record<string, unknown>) {
    await AccountsService.update(id, data);
  },

  async remove(id: string) {
    await AccountsService.delete(id);
  },

  async search(query: string): Promise<LookupOption[]> {
    const result = await AccountsService.getAll({
      filter: `contains(name,'${query}')`,
      top: 25,
      orderBy: ["name asc"],
    });
    return (result.data ?? []).map((a: Accounts) => ({
      id: a.accountid,
      name: a.name,
    }));
  },
};
