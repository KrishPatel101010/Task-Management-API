import { signUpService, loginService } from "../services/auth.services.ts";
import type { Request, Response } from "express";

export const signUpController = async (req: Request, res: Response) => {
  try {
    await signUpService(req.body);
    return res.status(201).json({ message: "Sign Up successfully." });
  } catch (error) {
    return res.status(400).json({ error: (error as Error).message });
  }
};

export const loginController = async (req: Request, res: Response) => {
  try {
    const token = await loginService(req.body);
    return res
      .status(200)
      .json({ message: "Login successfully.", Token: token });
  } catch (error) {
    return res.status(400).json({ error: (error as Error).message });
  }
};
