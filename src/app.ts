import express, { Request, Response } from "express";
import cookieParser from "cookie-parser"
import { authRoute } from "./modules/auth/auth.route.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { userRoute } from "./modules/user/user.route.js";
import { todoRoute } from "./modules/todo/todo.route.js";

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded());
app.use(cookieParser())

// root route
app.get("/", (req: Request, res: Response) => {
     res.send("Hello Next Level Developers!");
})

// auth route
app.use("/api/v1", authRoute)

// user route
app.use("/api/v1/users", userRoute)

// todo route
app.use("/api/v1/todos", todoRoute)

// 404 not found route
app.use((_req, res) => {
     res.status(404).json({
          success: false,
          message: "Route not found",
     });
});

app.use(errorHandler);

export default app;
