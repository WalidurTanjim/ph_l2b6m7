import bcrypt from "bcryptjs";
import jwt, { JwtPayload } from "jsonwebtoken";
import { pool } from "../../config/db.js";
import { SignInUser, User } from "./auth.interface.js";
import { AppError } from "../../errors/AppError.js";
import config from "../../config/index.js";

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
               throw new AppError("Email already exists", 409);
          }

          throw err;
     }
}

// signin
const signin = async(payload: SignInUser) => {
     const { email, password } = payload;

     try {
          const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);

          if(result?.rowCount === 0) {
               throw new AppError("Invali email address", 404);
          }

          const existingUser = result?.rows[0];
          const matchedPassword = await bcrypt.compare(password, existingUser?.password);

          if(!matchedPassword) {
               throw new AppError("Incorrect password", 401);
          }

          const token = jwt.sign({ id: existingUser?.id, role: existingUser?.role}, config?.JWT_SECRET as string, { expiresIn: '1h' });

          const refreshToken = jwt.sign({ id: existingUser?.id, role: existingUser?.role}, config?.JWT_REFRESH_TOKEN_SECRET as string, { expiresIn: '10d' });

          const { password: user_password, ...rest } = existingUser;

          return { rest, token, refreshToken };
     } catch(err) {
          console.error("Signin error:", err);

          throw err;
     }
}

// generateAccessToken
const generateAccessToken = async(token: string) => { 
     // if(!token) {
     //      throw new AppError("Forbidden access", 401)
     // }

     // const decoded = jwt.verify(token, config?.JWT_REFRESH_TOKEN_SECRET as string) as JwtPayload;

     // const user = await pool.query(`SELECT * FROM users WHERE id=$1`, [decoded?.id]);

     // if(user?.rowCount === 0) {
     //      throw new AppError("User not found!",404)
     // }

     // const user_payload: {
     //      id: string;
     //      role: string;
     // } = {
     //      id: user?.rows[0]?.id,
     //      role: user?.rows[0]?.role
     // }
     // const access_token = jwt.sign(user_payload, config?.JWT_SECRET as string, { expiresIn: "1h" });
     // return { access_token };

     if(!token) {
          throw new AppError("Forbidden access", 401)
     }

     const decoded = jwt.verify(token, config?.JWT_REFRESH_TOKEN_SECRET as string) as JwtPayload;

     const user = await pool.query(`SELECT * FROM users WHERE id=$1`, [decoded?.id]);
     if(user?.rowCount === 0) {
          throw new AppError("User not found!", 404)
     }

     const user_payload: {
          id: string;
          role: string;
     } = {
          id: user?.rows[0]?.id,
          role: user?.rows[0]?.role
     };

     const access_token = jwt.sign(user_payload, config?.JWT_SECRET as string, { expiresIn: "1h" });
     return { access_token }
}

export const authService = {
     signup,
     signin, 
     generateAccessToken
}
