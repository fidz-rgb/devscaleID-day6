import { todosTable } from "./db/schema";

export interface todoData{
    title: string;
    description: string;
 }

export interface updateTodoData{
    title?: string;
    description?: string;
 }