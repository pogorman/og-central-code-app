import { ProjectsService } from "../generated/services/ProjectsService";
import type { Projects } from "../generated/models/ProjectsModel";

export const projectService = {
  async list() {
    const result = await ProjectsService.getAll({
      filter: "statecode eq 0",
      orderBy: ["createdon desc"],
    });
    return { value: result.data ?? [] };
  },

  async get(id: string) {
    const result = await ProjectsService.get(id);
    return result.data as Projects;
  },

  async create(data: Record<string, unknown>) {
    const result = await ProjectsService.create(
      data as Parameters<typeof ProjectsService.create>[0]
    );
    return result.data as Projects;
  },

  async update(id: string, data: Record<string, unknown>) {
    await ProjectsService.update(id, data);
  },

  async remove(id: string) {
    await ProjectsService.delete(id);
  },
};
