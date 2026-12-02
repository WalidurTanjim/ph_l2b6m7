import express, { Request, Response } from "express";
import { authRoute } from "./modules/auth/auth.route.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded());

// root route
app.get("/", (req: Request, res: Response) => {
     res.send("Hello Next Level Developers!");
})

// auth route
app.use("/api/v1", authRoute)

// 404 not found route
app.use((_req, res) => {
     res.status(404).json({
          success: false,
          message: "Route not found",
     });
});

app.use(errorHandler);

export default app;
