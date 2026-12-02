import { pool } from "../../config/db.js"
import { AppError } from "../../errors/AppError.js";

// getUsers
const getUsers = async() => {
     const result = await pool.query(`SELECT * FROM users`);

     if(result?.rowCount === 0) {
          throw new AppError("No user found!", 404)
     }

     return result?.rows
}

export const userService = {
     getUsers,
}