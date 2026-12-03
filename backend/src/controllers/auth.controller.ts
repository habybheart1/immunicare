import type { Request, Response } from "express";
import { z } from "zod";
import {
  registerUser,
  loginUser,
  getCurrentUser,
} from "../services/auth.services.js";
import type { AuthRequest } from "../middleware/auth.js";

// Validation schemas
const registerSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  whatsappNumber: z
    .string()
    .regex(/^\+[1-9]\d{7,14}$/, "Use international format e.g. +2348012345678"),
  password: z.string().min(6),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

// REGISTER
export const register = async (req: Request, res: Response) => {
  try {
    const parsed = registerSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.flatten().fieldErrors,
      });
    }

    const result = await registerUser(parsed.data);

    return res.status(201).json(result);
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "An account with this email already exists"
    ) {
      return res.status(409).json({ error: error.message });
    }

    return res.status(500).json({
      error: "Something went wrong during registration",
    });
  }
};

// LOGIN
export const login = async (req: Request, res: Response) => {
  try {
    const parsed = loginSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Valid email and password are required",
      });
    }

    const result = await loginUser(parsed.data);

    return res.json(result);
  } catch (error) {
    if (error instanceof Error && error.message === "Invalid email or password") {
      return res.status(401).json({ error: error.message });
    }

    return res.status(500).json({
      error: "Something went wrong during login",
    });
  }
};

// GET CURRENT USER
export const me = async (req: AuthRequest, res: Response) => {
  try {
    const user = await getCurrentUser(req.user!.userId);

    if (!user) {
      return res.status(404).json({
        error: "User not found",
      });
    }

    return res.json({ user });
  } catch (error) {
    return res.status(500).json({
      error: "Something went wrong while fetching user",
    });
  }
};