import { UsersService } from '../services/users.service.js';
import { generateToken } from '../config/passport.config.js';
import { SafeUserDTO } from '../dto/user.dto.js';

export class SessionsController {
    constructor() {
        this.usersService = new UsersService();
    }

    register = async (req, res) => {
        try {
            const { first_name, last_name, email, age, password } = req.body;

            if (!first_name || !last_name || !email || !age || !password) {
                return res.status(400).json({ error: 'Todos los campos son obligatorios' });
            }

            const user = await this.usersService.registerUser({
                first_name,
                last_name,
                email,
                age: parseInt(age),
                password
            });

            res.status(201).json({
                message: 'Usuario registrado exitosamente',
                user: {
                    id: user.id,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email,
                    role: user.role
                }
            });
        } catch (error) {
            if (error.message.includes('ya existe')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    };

    login = async (req, res) => {
        try {

            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({ error: 'Email y contraseña son requeridos' });
            }

            const user = await this.usersService.loginUser(email, password);

            const token = generateToken(user);

            res.cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 24 * 60 * 60 * 1000
            });

            res.redirect('/profile');

        } catch (error) {
            res.redirect('/login?error=' + encodeURIComponent(error.message));
        }
    };

    getCurrentUser = async (req, res) => {
        try {
            const userDTO = SafeUserDTO.fromUser(req.user);
            res.json({ user: userDTO });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    requestPasswordReset = async (req, res) => {
        try {
            const { email } = req.body;

            if (!email) {
                return res.status(400).json({ error: 'Email es requerido' });
            }

            const result = await this.usersService.requestPasswordReset(email);

            res.json(result);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };

    resetPassword = async (req, res) => {
        try {
            const { token, newPassword } = req.body;

            if (!token || !newPassword) {
                return res.status(400).json({
                    error: 'Token y nueva contraseña son requeridos'
                });
            }

            const result = await this.usersService.resetPassword(token, newPassword);

            res.json(result);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };
}