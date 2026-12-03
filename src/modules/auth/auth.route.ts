import express from "express";
import { authController } from "./auth.controller.js";

const router = express.Router();

router.post("/auth/signup", authController?.signup)
router.post("/auth/signin", authController?.signin)
router.post("/auth/refresh-token", authController?.generateAccessToken) 

export const authRoute = router;
