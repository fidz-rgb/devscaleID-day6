import {
    getTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
    completeTodo
 } from "./todos.repository";
import type { todoData } from "./todos.types";


//
 export function listTodos(){
    return getTodos();
 }

export function getTodo(todoId: number){
    return getTodoById(todoId);
}

export function insertTodo(todoData: todoData){
    if(!todoData.title || !todoData.description){
        return Response.json({error: "title and body is empty"}, {status: 400});
    }

    return createTodo(todoData);
}

export function changeTodo(todoId: number, todoData: todoData){
    return updateTodo(todoId, todoData);
}

export function removeTodo(todoId: number){
    return deleteTodo(todoId);
}

export async function setTodoComplet(todoId: number) {
    const existingTodo = await getTodoById(todoId);
    if(!existingTodo){
        return null;
    }
    return completeTodo(todoId);
}