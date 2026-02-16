// routes/auth.routes.ts
import express from "express";
import { signup, login, getMe } from "../controller/user";
import { authenticate } from "../middleware/auth";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

// Protect this route
router.get("/me", authenticate, getMe);

export default router;
