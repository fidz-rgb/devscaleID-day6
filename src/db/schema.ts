import { sqliteTable, int, text } from "drizzle-orm/sqlite-core";

export const todosTable = sqliteTable("todos", {
    id: int("id").primaryKey({autoIncrement: true}),
    title: text("title").notNull(),
    description: text("description").notNull(),
    completed: int("completed", { mode: "boolean" }).notNull().default(false),
});