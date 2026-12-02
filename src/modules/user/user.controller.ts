import { NextFunction, Request, Response } from "express";
import { userService } from "./user.service.js";

// getUsers
const getUsers = async(req: Request, res: Response, next: NextFunction) => {
     try{
          const result = await userService?.getUsers();

          return res.status(200).json({
               success: true,
               message: "User retrived successfully",
               data: result
          })
     } catch(err) {
          console.error("Get users error ctrl:", err)

          next(err);
     }
}

export const userController = {
     getUsers,
}