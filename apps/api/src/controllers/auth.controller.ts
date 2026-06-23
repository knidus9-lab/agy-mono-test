import { Request, Response } from "express";
import { authService } from "../services/auth.service";

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const result = await authService.login(email, password);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const setup = async (req: Request, res: Response) => {
  const { email, password, name, username } = req.body;
  try {
    const result = await authService.setupAdmin({ email, password, name, username });
    res.json({ success: true, user: result });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const register = async (req: Request, res: Response) => {
  const { email, password, name, username, role } = req.body;
  try {
    const result = await authService.register({ email, password, name, username, role });
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
