import { NextFunction, Request, Response } from "express"
import { authService } from "./auth.service.js";

// createUser
const createUser = async(req: Request, res: Response, next: NextFunction) => {
     const user_body = req?.body;

     try{
          const result = await authService?.signup(user_body);
          // console.log("Create user result ctrl:", result);

          return res.status(201).json({
               success: true,
               message: "Signup successfully",
               data: result
          })
     } catch(err) {
          console.error("Create user err ctrl:", err);
          next(err);
     }
}

export const authController = {
     createUser,
}