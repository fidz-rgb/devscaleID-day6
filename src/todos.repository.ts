import { eq } from "drizzle-orm";
import { db } from "./db/client";
import { todosTable } from "./db/schema";
import type { todoData } from "./todos.types";


//
export async function getTodos() {
    const todos = await db.select().from(todosTable);
    return todos;
}

export async function getTodoById(todoId: number) {
    const [todo] = await db
    .select()
    .from(todosTable)
    .where(eq(todosTable.id, Number(todoId)));

    return todo;
}

export async function createTodo(todoData: todoData) {
    const [newTodo] = await db
    .insert(todosTable)
    .values({title: todoData.title, description: todoData.description})
    .returning();

    return newTodo;
}

export async function updateTodo(todoId: number, todoData: todoData) {
    const [updateTodo] = await db
    .update(todosTable)
    .set({title: todoData.title, description: todoData.description})
    .where(eq(todosTable.id, Number(todoId)))
    .returning();

    return updateTodo;
}

export async function deleteTodo(todoId: number) {
    const [deleteTodo] = await db
    .delete(todosTable)
    .where(eq(todosTable.id, todoId))
    .returning()

    return deleteTodo;
}

export async function completeTodo(todoId: number) {
    const [updatedTodo] = await db
    .update(todosTable)
    .set({ completed: true })
    .where(eq(todosTable.id, todoId))
    .returning();
    return updatedTodo;
}