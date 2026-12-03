import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
const router = Router();
router.post('/login', async (req, res, next) => {
  try {
    const body = z.object({
      email: z.string().email(),
      password: z.string().min(1)
    }).parse(req.body);
    const adminEmail = process.env.ADMIN_EMAIL;
    const storedPassword = process.env.ADMIN_PASSWORD;
    const jwtSecret = process.env.JWT_SECRET;
    if (!adminEmail || !storedPassword || !jwtSecret) {
      return res.status(500).json({
        message: 'Admin credentials or JWT secret are not configured.'
      });
    }
    const emailMatches =
      body.email.toLowerCase() === adminEmail.toLowerCase();

    let passwordMatches = false;
    if (/^\$2[aby]\$/.test(storedPassword)) {
      passwordMatches = await bcrypt.compare(
        body.password,
        storedPassword
      );
    } else {
      passwordMatches = body.password === storedPassword;
    }
    if (!emailMatches || !passwordMatches) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      });
    }
    const token = jwt.sign(
      {
        role: 'admin',
        email: adminEmail
      },
      jwtSecret,
      {
        expiresIn: '8h'
      }
    );
    res.json({
      token,
      email: adminEmail
    });

  } catch (error) {
    next(error);
  }
});

export default router;
