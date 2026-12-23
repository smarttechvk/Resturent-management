import express from "express";
import { loginUser, registerUser } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/registeruser", registerUser);
router.post("/loginuser", loginUser)

export { router as authRouter }; 