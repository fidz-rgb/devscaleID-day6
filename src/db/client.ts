import {drizzle} from "drizzle-orm/libsql";

const dbFIleName = Bun.env.DB_FILE_NAME;
if(!dbFIleName){
    throw new Error("DB_FILE_NAME is not set");
}

export const db = drizzle(dbFIleName);