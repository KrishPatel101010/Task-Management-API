import express, { Router } from "express";
import {
  signUpController,
  loginController,
} from "../controllers/index.ts";

const router: Router = express.Router();

router.post("/signup", signUpController);
router.post("/login", loginController);

export default router;
