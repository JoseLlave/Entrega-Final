import { UsersDAO } from '../dao/users.dao.js';
import { UserDTO, SafeUserDTO } from '../dto/user.dto.js';

export class UsersRepository {
  constructor() {
    this.usersDAO = new UsersDAO();
  }

  async createUser(userData) {
    try {
      const user = await this.usersDAO.createUser(userData);
      return UserDTO.fromUser(user);
    } catch (error) {
      throw error;
    }
  }

  async getUserByEmail(email) {
    try {
      const user = await this.usersDAO.findUserByEmail(email);
      console.log('🔍 Repository - User encontrado:', {
        email: user?.email,
        hasPassword: !!user?.password,
        passwordLength: user?.password ? user.password.length : 0
      });
      return user;
    } catch (error) {
      throw error;
    }
  }

  async getUserById(id) {
    try {
      const user = await this.usersDAO.findUserById(id);
      return user ? SafeUserDTO.fromUser(user) : null;
    } catch (error) {
      throw error;
    }
  }

  async updateUser(id, updateData) {
    try {
      const user = await this.usersDAO.updateUser(id, updateData);
      return user;
    } catch (error) {
      throw error;
    }
  }

  async getAllUsers() {
    try {
      const users = await this.usersDAO.getAllUsers();
      return SafeUserDTO.fromUsers(users);
    } catch (error) {
      throw error;
    }
  }

  async getUserForLogin(email) {
    try {
      return await this.usersDAO.findUserByEmail(email);
    } catch (error) {
      throw error;
    }
  }
}