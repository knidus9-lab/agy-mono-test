import { Request, Response } from "express";
import { messagesService } from "../services/messages.service";

export const getMessages = async (req: Request, res: Response) => {
  try {
    const messages = await messagesService.getAllMessages();
    res.json(messages);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const createMessage = async (req: Request, res: Response) => {
  try {
    const msg = await messagesService.createMessage(req.body);
    res.status(201).json(msg);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
