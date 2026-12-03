import { NextFunction, Request, Response } from "express"
import jwt, { JwtPayload } from "jsonwebtoken"
import { AppError } from "../errors/AppError.js";
import config from "../config/index.js";

const auth = (...roles: string[]) => {
     return (req: Request, res: Response, next: NextFunction) => {
          try {
               const token = req?.headers?.authorization;

               if (!token) {
                    throw new AppError("Forbidded access", 401);
               }

               const decoded = jwt.verify(token, config?.JWT_SECRET as string) as JwtPayload;
               req.user = decoded;

               if(roles?.length && !roles.includes(decoded?.role)) {
                    throw new AppError("Unauthorized access", 403)
               }

               next();
          } catch(err) {
               console.error("Auth middleware err:", err);
               next(err);
          }
     }
}

export default auth;
