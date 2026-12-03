import { NextFunction, Request, Response } from "express"
import { authService } from "./auth.service.js";

// signinsignup
const signup = async(req: Request, res: Response, next: NextFunction) => {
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

// signin
const signin = async(req: Request, res: Response, next: NextFunction) => {
     const user_body = req?.body;

     try {
          const result = await authService?.signin(user_body);
          // console.log("Signin user from ctrl:", result)

          const { refreshToken } = result;
          res.cookie("refresh_token", refreshToken, {
               secure: false,
               httpOnly: true,
               sameSite: "lax",
               path: "/",
               domain: "localhost"
          })

          return res.status(200).json({
               success: true,
               message: "Signin successfully",
               data: result
          })
     } catch(err) {
          next(err);
     }
}

// generateAccessToken
const generateAccessToken = async(req: Request, res: Response, next: NextFunction) => {
     try{
          const result = await authService?.generateAccessToken(req?.cookies?.refresh_token as string);

          res.status(201).json({
               success: true,
               message: "Access token generated successfully",
               data: result
          })
     } catch(err) {
          console.error("Generate access token err ctrl:", err);
          next(err);
     }
}

export const authController = {
     signup,
     signin,
     generateAccessToken
}