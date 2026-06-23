import { db } from "@repo/db";
import { userModel } from "../data/mock-data";

export class UsersRepository {
  async findByEmail(email: string) {
    try {
      return await db.user.findUnique({ where: { email } });
    } catch {
      return userModel.findByEmail(email);
    }
  }

  async findFirst() {
    try {
      return await db.user.findFirst();
    } catch {
      return userModel.findFirst();
    }
  }

  async create(data: any) {
    try {
      return await db.user.create({ data });
    } catch (err: any) {
      return userModel.add(data);
    }
  }
}

export const usersRepository = new UsersRepository();
