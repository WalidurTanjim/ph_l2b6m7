import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError.js";

export function errorHandler( err: any, req: Request, res: Response, next: NextFunction ) {
     // ১. পরিচিত AppError (যেমন 404, 409)
     if (err instanceof AppError) {
          return res.status(err.statusCode).json({
               success: false,
               message: err.message,
          });
     }

     // ২. বিকল্প: raw pg error code সরাসরি middleware-এও ধরতে পারেন
     if (err?.code === "22P02") {
          return res.status(400).json({
               success: false,
               message: "Wrong input format",
          });
     }

     // ৩. বাকি সব অপ্রত্যাশিত error (throw err হয়ে আসা)
     console.error("Unhandled Error:", err);

     return res.status(500).json({
          success: false,
          message: err?.message || "Internal Server Error",
     });
}