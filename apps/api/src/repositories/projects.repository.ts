import { db } from "@repo/db";
import { projectModel } from "../data/mock-data";

export class ProjectsRepository {
  async findAll() {
    try {
      return await db.project.findMany({ orderBy: { createdAt: "desc" } });
    } catch {
      return projectModel.getAll();
    }
  }

  async findById(id: string) {
    try {
      return await db.project.findUnique({ where: { id } });
    } catch {
      return projectModel.getAll().find((p) => p.id === id) || null;
    }
  }

  async create(data: {
    title: string;
    description: string;
    imageUrl?: string | null;
    demoUrl?: string | null;
    githubUrl?: string | null;
    technologies: string[];
    featured?: boolean;
  }) {
    try {
      return await db.project.create({ data });
    } catch {
      return projectModel.add({ ...data, featured: data.featured ?? false });
    }
  }

  async update(
    id: string,
    data: {
      title?: string;
      description?: string;
      imageUrl?: string | null;
      demoUrl?: string | null;
      githubUrl?: string | null;
      technologies?: string[];
      featured?: boolean;
    }
  ) {
    try {
      return await db.project.update({
        where: { id },
        data,
      });
    } catch {
      return projectModel.update(id, data);
    }
  }

  async deleteById(id: string) {
    try {
      await db.project.delete({ where: { id } });
      return true;
    } catch {
      return projectModel.delete(id);
    }
  }
}

export const projectsRepository = new ProjectsRepository();
