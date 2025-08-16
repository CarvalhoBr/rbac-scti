import { Request, Response, Router } from "express";
import { UserRepository } from "../infra/repositories/UserRepository";
import connection from "../infra/db";
import crypto from 'crypto';

const userRoutes = Router()

userRoutes.post('/', async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const userRepository = new UserRepository(connection);

  const hashedPassword = crypto
    .createHash('sha256')
    .update(`${password}${process.env.PWD_SALT}`)
    .digest('hex');

  const user = await userRepository.create({ name, email, password: hashedPassword, role: 'user' });

  return res.json({ success: true })
})

userRoutes.get('/', async (req: Request, res: Response) => {
  const userRepository = new UserRepository(connection);
  const users = await userRepository.findAll();
  return res.json(users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.created_at,
  })));
})

export default userRoutes