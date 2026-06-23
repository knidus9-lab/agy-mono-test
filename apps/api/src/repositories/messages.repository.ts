import { db } from "@repo/db";
import { messageModel } from "../data/mock-data";

export class MessagesRepository {
  async findAll() {
    try {
      return await db.message.findMany({ orderBy: { createdAt: "desc" } });
    } catch {
      return messageModel.getAll();
    }
  }

  async create(data: { name: string; email: string; subject: string; message: string }) {
    try {
      return await db.message.create({ data });
    } catch {
      return messageModel.add(data);
    }
  }
}

export const messagesRepository = new MessagesRepository();
