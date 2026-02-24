import { ActionItemsService } from "../generated/services/ActionItemsService";
import type { ActionItems } from "../generated/models/ActionItemsModel";

export const actionItemService = {
  async list() {
    const result = await ActionItemsService.getAll({
      filter: "statecode eq 0",
      orderBy: ["tdvsp_date desc"],
    });
    return { value: result.data ?? [] };
  },

  async get(id: string) {
    const result = await ActionItemsService.get(id);
    return result.data as ActionItems;
  },

  async create(data: Record<string, unknown>) {
    const result = await ActionItemsService.create(
      data as Parameters<typeof ActionItemsService.create>[0]
    );
    return result.data as ActionItems;
  },

  async update(id: string, data: Record<string, unknown>) {
    await ActionItemsService.update(id, data);
  },

  async remove(id: string) {
    await ActionItemsService.delete(id);
  },
};
