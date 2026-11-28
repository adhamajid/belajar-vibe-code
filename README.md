# Belajar Vibe Code

API TypeScript dengan Bun dan ElysiaJS. Akses MySQL menggunakan Drizzle ORM dan driver mysql2.

## Menjalankan API

```sh
bun install
cp .env.example .env
bun run dev
```

Jalankan `curl -fsS http://127.0.0.1:3000/health` untuk melihat respons `Hello World` (HTTP 200). Gunakan `bun run db:check` untuk mengecek koneksi MySQL.

## Menyiapkan MySQL lokal

Di MySQL lokal, buat database `belajar_vibe_code` dan akun aplikasi dengan izin untuk mengakses serta memigrasikan database tersebut. Contoh berikut dijalankan oleh administrator MySQL.

```sql
CREATE DATABASE belajar_vibe_code;
CREATE USER 'app'@'localhost' IDENTIFIED BY 'local_password';
GRANT ALL PRIVILEGES ON belajar_vibe_code.* TO 'app'@'localhost';
```

Sesuaikan `DATABASE_URL` di `.env` dengan database dan akun lokal, lalu jalankan `bun run db:check`.

## Migrasi

Saat menambah atau mengubah tabel di `src/db/schema.ts`, jalankan `bun run db:generate` untuk menghasilkan migrasi di `drizzle/`. Periksa SQL yang dihasilkan, lalu jalankan `bun run db:migrate` untuk menerapkannya ke database pada `DATABASE_URL`. Simpan hasil migrasi bersama perubahan skema di Git. Proyek awal belum memiliki tabel aplikasi.
