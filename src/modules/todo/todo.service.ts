import { pool } from "../../config/db.js";
import { AppError } from "../../errors/AppError.js";
import { CreateTodo } from "./todo.interface.js";

// createTodo
const createTodo = async(payload: CreateTodo) => {
     const { user_id, title } = payload;

     const result = await pool.query(`INSERT INTO todos(user_id, title) VALUES($1, $2) RETURNING *`, [user_id, title]);

     return result?.rows[0]
}

// deleteTodo
const deleteTodo = async(id: string, user_id: string) => {
     const existingTodo = await pool.query(`SELECT * FROM todos WHERE id=$1`, [id]);
     if(existingTodo.rowCount === 0) {
          throw new AppError("Todo not found!", 404);
     }

     const existingUser = await pool.query(`SELECT * FROM users WHERE id=$1`, [existingTodo?.rows[0]?.user_id]);
     // console.log("user:", existingTodo?.rows[0], existingUser?.rows[0], user_id)
     if(existingUser?.rows[0]?.id !== user_id) {
          throw new AppError("You can't delete this", 401) 
     }

     const result = await pool.query(`DELETE FROM todos WHERE id=$1`, [id]);
     return result;
}

export const todoService = {
     createTodo,
     deleteTodo,
}