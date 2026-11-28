import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { createConnection } from "mysql2/promise";

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error("Atur DATABASE_URL sebelum mengecek koneksi MySQL.");
}

const connection = await createConnection(url);
try {
  await drizzle({ client: connection }).execute(sql`SELECT 1`);
  console.log("Koneksi Drizzle ke MySQL berhasil.");
} finally {
  await connection.end();
}
