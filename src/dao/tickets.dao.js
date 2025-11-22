import Ticket from '../models/ticket.model.js';

export class TicketsDAO {
  async createTicket(ticketData) {
    try {
      const ticket = new Ticket(ticketData);
      return await ticket.save();
    } catch (error) {
      throw new Error(`Error creating ticket: ${error.message}`);
    }
  }

  async getTicketById(id) {
    try {
      return await Ticket.findById(id).populate('purchaser');
    } catch (error) {
      throw new Error(`Error finding ticket by id: ${error.message}`);
    }
  }

  async getTicketsByUser(userId) {
    try {
      return await Ticket.find({ purchaser: userId }).populate('purchaser');
    } catch (error) {
      throw new Error(`Error finding tickets by user: ${error.message}`);
    }
  }

  async getAllTickets() {
    try {
      return await Ticket.find().populate('purchaser');
    } catch (error) {
      throw new Error(`Error getting all tickets: ${error.message}`);
    }
  }
}