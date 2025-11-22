import { TicketsDAO } from '../dao/tickets.dao.js';

export class TicketsRepository {
  constructor() {
    this.ticketsDAO = new TicketsDAO();
  }

  async createTicket(ticketData) {
    try {
      return await this.ticketsDAO.createTicket(ticketData);
    } catch (error) {
      throw error;
    }
  }

  async getTicketById(id) {
    try {
      return await this.ticketsDAO.getTicketById(id);
    } catch (error) {
      throw error;
    }
  }

  async getTicketsByUser(userId) {
    try {
      return await this.ticketsDAO.getTicketsByUser(userId);
    } catch (error) {
      throw error;
    }
  }
}