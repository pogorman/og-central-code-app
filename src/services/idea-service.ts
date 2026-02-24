import { IdeasService } from "../generated/services/IdeasService";
import type { Ideas } from "../generated/models/IdeasModel";

export const ideaService = {
  async list() {
    const result = await IdeasService.getAll({
      filter: "statecode eq 0",
      orderBy: ["tdvsp_name asc"],
    });
    return { value: result.data ?? [] };
  },

  async get(id: string) {
    const result = await IdeasService.get(id);
    return result.data as Ideas;
  },

  async create(data: Record<string, unknown>) {
    const result = await IdeasService.create(
      data as Parameters<typeof IdeasService.create>[0]
    );
    return result.data as Ideas;
  },

  async update(id: string, data: Record<string, unknown>) {
    await IdeasService.update(id, data);
  },

  async remove(id: string) {
    await IdeasService.delete(id);
  },
};
