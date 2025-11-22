  import mongoose from 'mongoose';
  import bcrypt from 'bcrypt';

  const userSchema = new mongoose.Schema({
    first_name: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
      minlength: [2, 'El nombre debe tener al menos 2 caracteres']
    },
    last_name: {
      type: String,
      required: [true, 'El apellido es requerido'],
      trim: true,
      minlength: [2, 'El apellido debe tener al menos 2 caracteres']
    },
    email: {
      type: String,
      required: [true, 'El email es requerido'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Email inválido']
    },
    age: {
      type: Number,
      required: [true, 'La edad es requerida'],
      min: [0, 'La edad no puede ser negativa'],
      max: [120, 'La edad no puede ser mayor a 120']
    },
    password: {
      type: String,
      required: [true, 'La contraseña es requerida'],
      minlength: [6, 'La contraseña debe tener al menos 6 caracteres']
    },
    cart: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Cart'
    },
    role: {
      type: String,
      default: 'user',
      enum: {
        values: ['user', 'admin', 'premium'],
        message: 'Rol inválido'
      }
    },
    last_password_change: {
      type: Date,
      default: Date.now
    }
  }, {
    timestamps: true
  });

  userSchema.pre('save', async function(next) {
    if (this.isNew && !this.cart) {
      try {
        const Cart = mongoose.model('Cart');
        const cart = new Cart({ products: [] });
        await cart.save();
        this.cart = cart._id;
      } catch (error) {
        return next(error);
      }
    }
    next();
  });

  userSchema.pre('save', function(next) {
    if (!this.isModified('password')) return next();

    this.last_password_change = new Date();
    next();
  });

  export default mongoose.model('User', userSchema);