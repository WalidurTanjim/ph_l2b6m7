import bcrypt from "bcryptjs";
import { pool } from "../../config/db.js";
import { User } from "./auth.interface.js";
import { AppError } from "../../errors/AppError.js";

// signup
const signup = async(payload: User) => {
     const { name, email, password, role} = payload;

     const hashedPassword = await bcrypt.hash(password, 10);

     try{
          const result = await pool.query(`INSERT INTO users(name, email, password, role) VALUES($1, $2, $3, $4) RETURNING *`, [name, email, hashedPassword, role]);

          return result?.rows;
     } catch(err: any) {
          console.error("Create user error:", err);

          if(err?.code === "23505") {
               throw new AppError("This email already resigtered. Try another.", 409);
          }

          throw err;
     }
}

export const authService = {
     signup,
}
