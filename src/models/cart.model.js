import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
  products: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    }
  }]
}, {
  timestamps: true
});

cartSchema.methods.calculateTotal = function() {
  return this.products.reduce((total, item) => {
    return total + (item.product.price * item.quantity);
  }, 0);
};

export default mongoose.model('Cart', cartSchema);