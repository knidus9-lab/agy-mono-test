import { projectsRepository } from "../repositories/projects.repository";

export class ProjectsService {
  async getAllProjects() {
    return await projectsRepository.findAll();
  }

  async getProjectById(id: string) {
    const project = await projectsRepository.findById(id);
    if (!project) throw new Error("Project not found");
    return project;
  }

  async createProject(data: any) {
    return await projectsRepository.create(data);
  }

  async updateProject(id: string, data: any) {
    // Validate project existence
    const project = await projectsRepository.findById(id);
    if (!project) throw new Error("Project not found");
    return await projectsRepository.update(id, data);
  }

  async deleteProject(id: string) {
    const project = await projectsRepository.findById(id);
    if (!project) throw new Error("Project not found");
    return await projectsRepository.deleteById(id);
  }
}

export const projectsService = new ProjectsService();
