import { messagesRepository } from "../repositories/messages.repository";

export class MessagesService {
  async getAllMessages() {
    return await messagesRepository.findAll();
  }

  async createMessage(data: any) {
    return await messagesRepository.create(data);
  }
}

export const messagesService = new MessagesService();
