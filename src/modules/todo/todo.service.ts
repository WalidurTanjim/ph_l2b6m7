import { pool } from "../../config/db.js";
import { CreateTodo } from "./todo.interface.js";

// createTodo
const createTodo = async(payload: CreateTodo) => {
     const { user_id, title } = payload;

     const result = await pool.query(`INSERT INTO todos(user_id, title) VALUES($1, $2) RETURNING *`, [user_id, title]);

     return result?.rows[0]
}

export const todoService = {
     createTodo
}