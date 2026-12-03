import { NextFunction, Request, Response } from "express";
import { todoService } from "./todo.service.js";
import sendResponse from "../../utils/sendResponse.js";

// createTodo
const createTodo = async(req: Request, res: Response, next: NextFunction) => {
     try{
          const result = await todoService?.createTodo(req?.body);

          return sendResponse(res, {
               statusCode: 201,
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
          await todoService?.deleteTodo(req?.params?.id as string, id);
          // console.log(result)
          return sendResponse(res, {
               statusCode: 204,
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