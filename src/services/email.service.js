import nodemailer from 'nodemailer';

export class EmailService {
  constructor() {
    console.log('📧 Configurando email service...');
    
    // ✅ CONFIGURACIÓN EXPLÍCITA PARA GMAIL
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // true para 465, false para otros puertos
      auth: {
        user: 'rodolfollave123@gmail.com', // ⚠️ Hardcodeado temporalmente
        pass: 'kqtx inxa pezm lgrw'       // ⚠️ Hardcodeado temporalmente
      },
      tls: {
        rejectUnauthorized: false // Para desarrollo
      }
    });

    this.verifyConnection();
  }

  async verifyConnection() {
    try {
      await this.transporter.verify();
      console.log('✅ Conexión con Gmail establecida correctamente');
    } catch (error) {
      console.error('❌ Error conectando con Gmail:');
      console.error('Código:', error.code);
      console.error('Comando:', error.command);
      console.error('Respuesta:', error.response);
    }
  }

  async sendPasswordResetEmail(email, resetToken) {
    console.log('📨 Intentando enviar email a:', email);
    
    const resetLink = `http://localhost:8080/reset-password?token=${resetToken}`;
    
    const mailOptions = {
      from: '"Ecommerce App" <rodolfollave123@gmail.com>',
      to: email,
      subject: 'Recuperación de Contraseña - Ecommerce',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Recuperación de Contraseña</h2>
          <p>Hemos recibido una solicitud para restablecer tu contraseña.</p>
          <p>Haz clic en el siguiente enlace:</p>
          <p><a href="${resetLink}">${resetLink}</a></p>
          <p><strong>⚠️ Este enlace expirará en 1 hora.</strong></p>
        </div>
      `
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      console.log('✅ Email enviado exitosamente!');
      return true;
    } catch (error) {
      console.error('❌ Error enviando email:', error.message);
      return false;
    }
  }
}