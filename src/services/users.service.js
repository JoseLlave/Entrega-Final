import { UsersRepository } from '../repositories/users.repository.js';
import { EmailService } from './email.service.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

export class UsersService {
  constructor() {
    this.usersRepository = new UsersRepository();
    this.emailService = new EmailService();
  }

  async registerUser(userData) {
    try {
      const existingUser = await this.usersRepository.getUserByEmail(userData.email);
      if (existingUser) {
        throw new Error('El usuario ya existe');
      }

      const hashedPassword = await bcrypt.hash(userData.password, 12);
      const user = await this.usersRepository.createUser({
        ...userData,
        password: hashedPassword
      });

      return user;
    } catch (error) {
      throw error;
    }
  }

  async loginUser(email, password) {
    try {

      const user = await this.usersRepository.getUserByEmail(email);
      if (!user) {
        throw new Error('Usuario no encontrado');
      }

      if (!user.password) {
        throw new Error('Error en la configuración de la cuenta');
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new Error('Contraseña incorrecta');
      }

      return user;

    } catch (error) {
      throw error;
    }
  }

  async getUserProfile(id) {
    try {
      return await this.usersRepository.getUserById(id);
    } catch (error) {
      throw error;
    }
  }

  async requestPasswordReset(email) {
    try {
      const user = await this.usersRepository.getUserByEmail(email);
      if (!user) {
        throw new Error('Usuario no encontrado');
      }

      const resetToken = jwt.sign(
        { id: user._id || user.id, email: user.email },
        process.env.JWT_RESET_SECRET,
        { expiresIn: '1h' }
      );

      const emailSent = await this.emailService.sendPasswordResetEmail(email, resetToken);

      if (!emailSent) {
        throw new Error('Error enviando el email de recuperación');
      }

      return { message: 'Email de recuperación enviado' };
    } catch (error) {
      throw error;
    }
  }

  async resetPassword(token, newPassword) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_RESET_SECRET);

      const user = await this.usersRepository.getUserByEmail(decoded.email);
      if (!user) {
        throw new Error('Usuario no encontrado');
      }

      const isSamePassword = await bcrypt.compare(newPassword, user.password);
      if (isSamePassword) {
        throw new Error('La nueva contraseña no puede ser igual a la anterior');
      }

      const hashedPassword = await bcrypt.hash(newPassword, 12);
      const updatedUser = await this.usersRepository.updateUser(user._id || user.id, {
        password: hashedPassword,
        last_password_change: new Date()
      });

      return { message: 'Contraseña actualizada exitosamente' };
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new Error('El enlace de recuperación ha expirado');
      }
      if (error.name === 'JsonWebTokenError') {
        throw new Error('Token inválido');
      }
      throw error;
    }
  }

  async getAllUsers() {
    try {
      return await this.usersRepository.getAllUsers();
    } catch (error) {
      throw error;
    }
  }

  async updateUserRole(id, newRole) {
    try {
      const validRoles = ['user', 'admin', 'premium'];
      if (!validRoles.includes(newRole)) {
        throw new Error('Rol inválido');
      }

      return await this.usersRepository.updateUser(id, { role: newRole });
    } catch (error) {
      throw error;
    }
  }
}