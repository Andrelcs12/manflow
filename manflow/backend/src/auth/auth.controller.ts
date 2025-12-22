import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";
import { validateFields } from "../utils/utilscontroller";
import crypto from "crypto";

const ACCESS_TOKEN_EXPIRES = "15m";
const REFRESH_TOKEN_DAYS = 7;

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    validateFields({ email, password });

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Credenciais inválidas" });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Credenciais inválidas" });
    }

    const accessToken = jwt.sign(
      { role: user.role },
      process.env.JWT_SECRET as string,
      { subject: user.id, expiresIn: ACCESS_TOKEN_EXPIRES }
    );

    const refreshToken = crypto.randomBytes(40).toString("hex");

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiresAt: new Date(
          Date.now() + REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000
        )
      }
    });

    return res.json({
      accessToken,
      refreshToken
    });

  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};

export const me = async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ message: "Não autenticado" });
  }

  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true
    }
  });

  return res.json(user);
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    validateFields({ refreshToken });

    const storedToken = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true }
    });

    if (!storedToken || storedToken.expiresAt < new Date()) {
      return res.status(401).json({ message: "Refresh token inválido" });
    }

    const newAccessToken = jwt.sign(
      { role: storedToken.user.role },
      process.env.JWT_SECRET as string,
      {
        subject: storedToken.user.id,
        expiresIn: ACCESS_TOKEN_EXPIRES
      }
    );

    return res.json({ accessToken: newAccessToken });

  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    validateFields({ refreshToken });

    await prisma.refreshToken.deleteMany({
      where: { token: refreshToken }
    });

    return res.status(204).send();

  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};
