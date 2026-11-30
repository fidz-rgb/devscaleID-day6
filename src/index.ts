import { eq } from "drizzle-orm";
import { db } from "./db/client";
import { todosTable } from "./db/schema";
import { changeTodo, getTodo, insertTodo, listTodos, removeTodo } from "./todos.services";

Bun.serve({
    port: 8000,
    routes: {
        "/todos": {
            GET: async() =>{
                const todos = await listTodos
                return Response.json({data: todos});
            },
            POST: async(req) =>{
                const body = await req.json() as {title: string; description: string;}
                
                const newTodo = await insertTodo(body);

                return Response.json(
                    {data: newTodo},{status: 201}
                )
            }
        },
        "/todos/:id": {
            GET: async(req) => {
                const todoId = req.params.id;
                if(Number.isNaN(todoId)){
                    return Response.json({error: "params is not a number!"}, {status: 400});
                }

                const todo = await getTodo(Number(todoId))
                
            
                return Response.json({data: todo});
            },
            PATCH: async(req) =>{
                const todoId = req.params.id;
                const body = await req.json() as {title: string; description: string;};
                
               if(Number.isNaN(todoId)){
                    return Response.json({error: "params is not a number!"}, {status: 400});
                }
                const todo = await changeTodo(Number(todoId), body)

                return Response.json({data: todo});
            },
            DELETE: async (req) => {
                const todoId = Number(req.params.id);
                    if(!Number.isInteger(todoId) || todoId <= 0){
                    return Response.json({error: "params is not a number!"}, {status: 400});
                }

                await removeTodo(Number(todoId));

                return Response.json({message: "DELETE successful!"}, {status: 204})
            },

        },
        "/todos/:id/complete": {
            POST: async(req) => {
                const todoId = Number(req.params.id);
                if(!Number.isInteger(todoId) || todoId <= 0){
                    return Response.json(
                    {error: "params is not a number!"}, 
                    {status: 400}
                );
                }

                const [existingTodo] = await db
                .select()
                .from(todosTable)
                .where(eq(todosTable.id, Number(todoId)));

                if (!existingTodo) {
                    return Response.json(
                        {error: "todo not found"},
                        {status: 404}
                    );
                }

                const [updateTodo] = await db
                .update(todosTable)
                .set({ completed: true })
                .where(eq(todosTable.id, todoId))
                .returning();
            
                return Response.json({data: updateTodo}, {status:200});
            },
        },
    },
});