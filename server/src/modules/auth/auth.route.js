import { Router } from "express";
import { login, profile, register } from "./user.controller.js";
import  authMiddleware  from "../../middlewares/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authMiddleware, profile);

export default router;
