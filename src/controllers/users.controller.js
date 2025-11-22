import { UsersService } from '../services/users.service.js';

export class UsersController {
  constructor() {
    this.usersService = new UsersService();
  }

  getAllUsers = async (req, res) => {
    try {
      const users = await this.usersService.getAllUsers();
      res.json({ users });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

  updateUserRole = async (req, res) => {
    try {
      const { id } = req.params;
      const { role } = req.body;

      if (!role) {
        return res.status(400).json({ error: 'El rol es requerido' });
      }

      const user = await this.usersService.updateUserRole(id, role);
      
      res.json({
        message: 'Rol de usuario actualizado exitosamente',
        user
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  deleteUser = async (req, res) => {
    try {
      // Esta funcionalidad se puede agregar al servicio si es necesaria
      res.json({ message: 'Funcionalidad en desarrollo' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
}