import { Router } from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const allowedStatuses = [
  'Pending',
  'Confirmed',
  'Packed',
  'Out for delivery',
  'Delivered',
  'Cancelled'
];

// CUSTOMER: Place an order
const orderSchema = z.object({
  customer: z.object({
    name: z.string().min(2),
    phone: z.string().regex(/^\d{10}$/),
    email: z.string().email().optional().or(z.literal(''))
  }),

  address: z.string().min(8),

  paymentMethod: z.enum([
    'Cash on Delivery',
    'UPI'
  ]).default('Cash on Delivery'),

  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.coerce.number().int().min(1).max(99)
    })
  ).min(1)
});

router.post('/', async (req, res, next) => {
  try {
    const input = orderSchema.parse(req.body);

    const ids = input.items.map(item => item.productId);

    const products = await Product.find({
      _id: { $in: ids },
      inStock: true
    });

    if (products.length !== new Set(ids).size) {
      return res.status(400).json({
        message: 'One or more products are unavailable.'
      });
    }

    const items = input.items.map(item => {
      const product = products.find(
        p => String(p._id) === item.productId
      );

      return {
        product: product._id,
        name: product.name,
        quantity: item.quantity,
        unitPrice: product.price
      };
    });

    const total = items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0
    );

    const order = await Order.create({
      ...input,
      items,
      total
    });

    res.status(201).json({
      message: 'Order placed successfully',
      orderId: order._id,
      total: order.total,
      status: order.status
    });

  } catch (error) {
    next(error);
  }
});


// CUSTOMER: Track an order
router.post('/track', async (req, res, next) => {
  try {
    const trackSchema = z.object({
      orderId: z.string().regex(
        /^[a-f\d]{24}$/i,
        'Invalid Order ID'
      ),
      phone: z.string().regex(
        /^\d{10}$/,
        'Enter a valid 10-digit phone number'
      )
    });

    const { orderId, phone } = trackSchema.parse(req.body);

    const order = await Order.findOne({
      _id: orderId,
      'customer.phone': phone
    });

    if (!order) {
      return res.status(404).json({
        message: 'Order not found. Please check your Order ID and phone number.'
      });
    }

    res.json({
      order: {
        orderId: order._id,

        customer: {
          name: order.customer.name
        },

        address: order.address,

        items: order.items.map(item => ({
          name: item.name,
          quantity: item.quantity,
          unitPrice: item.unitPrice
        })),

        total: order.total,
        paymentMethod: order.paymentMethod,
        status: order.status,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt
      }
    });

  } catch (error) {
    next(error);
  }
});


// ADMIN: Get all orders
router.get('/', requireAdmin, async (req, res, next) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(300);

    res.json(orders);

  } catch (error) {
    next(error);
  }
});


// ADMIN: Update order status
router.patch('/:id/status', requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: 'Invalid order ID.'
      });
    }

    const statusSchema = z.object({
      status: z.enum([
        'Pending',
        'Confirmed',
        'Packed',
        'Out for delivery',
        'Delivered',
        'Cancelled'
      ])
    });

    const { status } = statusSchema.parse(req.body);

    const order = await Order.findByIdAndUpdate(
      id,
      { $set: { status } },
      {
        new: true,
        runValidators: true
      }
    );

    if (!order) {
      return res.status(404).json({
        message: 'Order not found.'
      });
    }

    res.json(order);

  } catch (error) {
    next(error);
  }
});

export default router;
