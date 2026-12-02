import express from "express";
import { authController } from "./auth.controller.js";

const router = express.Router();

router.post("/auth/signup", authController?.createUser)

export const authRoute = router;
