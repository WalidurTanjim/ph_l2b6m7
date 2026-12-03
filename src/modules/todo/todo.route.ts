import express from "express";
import { todoController } from "./todo.controller.js";
import auth from "../../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", auth("admin", "moderator"), todoController?.createTodo)
router.delete("/:id", auth("admin", "moderator"), todoController?.deleteTodo)

export const todoRoute = router;
