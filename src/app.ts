import express, { Request, Response } from "express";

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded());

app.get("/", (req: Request, res: Response) => {
     res.send("Hello Next Level Developers!");
})

export default app;
