import { TicketsService } from '../services/tickets.service.js';

export class TicketsController {
  constructor() {
    this.ticketsService = new TicketsService();
  }

  processPurchase = async (req, res) => {
    try {
      const { cid } = req.params;
      const purchaserId = req.user.id;
      
      const result = await this.ticketsService.processPurchase(cid, purchaserId);
      
      res.json({
        message: result.unprocessedProducts 
          ? 'Compra procesada parcialmente' 
          : 'Compra procesada exitosamente',
        ticket: result.ticket,
        unprocessedProducts: result.unprocessedProducts
      });
    } catch (error) {
      if (error.message.includes('no encontrado') || error.message.includes('disponibles')) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };

  getTicketById = async (req, res) => {
    try {
      const { id } = req.params;
      
      const ticket = await this.ticketsService.getTicketById(id);
      
      res.json({ ticket });
    } catch (error) {
      if (error.message.includes('no encontrado')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };

  getTicketsByUser = async (req, res) => {
    try {
      const userId = req.user.id;
      
      const tickets = await this.ticketsService.getTicketsByUser(userId);
      
      res.json({ tickets });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
}