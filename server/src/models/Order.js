import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema(
  {
    customer: {
      name: {
        type: String,
        required: true
      },
      phone: {
        type: String,
        required: true
      },
      email: String
    },

    address: {
      type: String,
      required: true
    },

    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product'
        },
        name: String,
        quantity: {
          type: Number,
          min: 1
        },
        unitPrice: {
          type: Number,
          min: 0
        }
      }
    ],

    total: {
      type: Number,
      required: true,
      min: 0
    },

    paymentMethod: {
      type: String,
      enum: ['Cash on Delivery', 'UPI'],
      default: 'Cash on Delivery'
    },

    status: {
      type: String,
      enum: [
        'Pending',
        'Confirmed',
        'Packed',
        'Out for delivery',
        'Delivered',
        'Cancelled'
      ],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model('Order', orderSchema);
