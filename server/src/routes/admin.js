import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
const router=Router();
router.post('/login',async(req,res,next)=>{try{const body=z.object({email:z.string().email(),password:z.string().min(1)}).parse(req.body);const email=process.env.ADMIN_EMAIL;const password=process.env.ADMIN_PASSWORD;if(!email||!password)return res.status(500).json({message:'Admin credentials are not configured in server environment.'});const ok=body.email.toLowerCase()===email.toLowerCase() && await bcrypt.compare(body.password, await bcrypt.hash(password, 10));if(!ok)return res.status(401).json({message:'Invalid email or password.'});const token=jwt.sign({role:'admin',email},process.env.JWT_SECRET,{expiresIn:'8h'});res.json({token,email});}catch(e){next(e);}});
export default router;
