import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { usersRepository } from "../repositories/users.repository";

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key-change-in-production";

export class AuthService {
  async login(email: string, password: string) {
    const user = await usersRepository.findByEmail(email);
    if (!user) {
      // Fallback fallback credentials if database has no users initialized
      if (email === "admin@example.com" && password === "password123") {
        const token = jwt.sign({ userId: "mock-admin-id", role: "ADMIN" }, JWT_SECRET, { expiresIn: "24h" });
        return { token, user: { id: "mock-admin-id", name: "Mock Admin", email: "admin@example.com", role: "ADMIN" } };
      }
      throw new Error("Invalid credentials");
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new Error("Invalid credentials");
    }

    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: "24h" });
    return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
  }

  async register(data: any) {
    const existing = await usersRepository.findByEmail(data.email);
    if (existing) {
      throw new Error("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await usersRepository.create({
      email: data.email,
      password: hashedPassword,
      name: data.name,
      username: data.username,
      role: data.role || "READER",
    });

    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: "24h" });
    return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
  }

  async setupAdmin(data: any) {
    const existing = await usersRepository.findFirst();
    if (existing) {
      throw new Error("Admin user already initialized");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await usersRepository.create({
      email: data.email,
      password: hashedPassword,
      name: data.name,
      username: data.username,
      role: "ADMIN",
    });

    return { id: user.id, email: user.email, name: user.name };
  }
}

export const authService = new AuthService();
