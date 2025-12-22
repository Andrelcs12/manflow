import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma";
import { validateFields } from "../utils/utilscontroller";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;
    validateFields({ name, email, password });

    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) {
      return res.status(409).json({ message: "Usuário já existe" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role ?? "MEMBER"
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    return res.status(201).json(user);

  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};

export const createFirstUser = async (req: Request, res: Response) => {
  try {
    const count = await prisma.user.count();
    if (count > 0) {
      return res.status(403).json({
        message: "Usuário inicial já existe"
      });
    }

    const { name, email, password } = req.body;
    validateFields({ name, email, password });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "ADMIN",
        changePassword: false
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    return res.status(201).json(user);

  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};
