import { Elysia } from "elysia";

const app = new Elysia()
  .get("/health", () => "Hello World")
  .listen({ hostname: "127.0.0.1", port: Number(process.env.PORT ?? 3000) });

console.log(`API berjalan di ${app.server?.url}`);
