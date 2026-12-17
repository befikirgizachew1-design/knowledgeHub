import { env } from "../src/config/env.js";

console.log("Application environment:", env.NODE_ENV);
console.log("Application port:", env.PORT);
console.log("Database URL:", env.DATABASE_URL);
