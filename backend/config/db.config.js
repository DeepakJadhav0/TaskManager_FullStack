import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

    export const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "simp1e@123",
    database: "todo"});

    

console.log("Database connected successfully");

export default db;
