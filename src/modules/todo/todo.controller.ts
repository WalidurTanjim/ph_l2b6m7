import { NextFunction, Request, Response } from "express";
import { todoService } from "./todo.service.js";

// createTodo
const createTodo = async(req: Request, res: Response, next: NextFunction) => {
     try{
          const result = await todoService?.createTodo(req?.body);

          return res.status(201).json({
               success: true,
               message: "Todo created successfully",
               data: result
          })
     } catch(err) {
          console.error("Create todo error ctrl:", err);
          next(err);
     }
}

// deleteTodo
const deleteTodo = async(req: Request, res: Response, next: NextFunction) => {
     const { id } = req?.user;
     try{
          const result = await todoService?.deleteTodo(req?.params?.id as string, id);
          console.log(result)
          return res.status(204).json({
               success: true,
               message: `Todo deleted successfully. ID: ${req?.params?.id}` 
          })
     }catch(err) {
          console.error("Delete todo err ctrl:", err);
          next(err);
     }
}

export const todoController = {
     createTodo,
     deleteTodo,
}