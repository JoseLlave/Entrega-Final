import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true
  },
  purchase_datetime: {
    type: Date,
    required: true,
    default: Date.now
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  purchaser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  products: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    subtotal: {
      type: Number,
      required: true,
      min: 0
    }
  }]
}, {
  timestamps: true
});

ticketSchema.index({ purchaser: 1 });
ticketSchema.index({ code: 1 });

export default mongoose.model('Ticket', ticketSchema);

ticketSchema.pre('save', async function(next) {
  if (!this.code) {
    this.code = await this.constructor.generateUniqueCode();
  }
  next();
});

ticketSchema.statics.generateUniqueCode = async function() {
  const generateCode = () => {
    return `TICKET-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  };

  let code = generateCode();
  let exists = await this.findOne({ code });
  
  while (exists) {
    code = generateCode();
    exists = await this.findOne({ code });
  }
  
  return code;
};