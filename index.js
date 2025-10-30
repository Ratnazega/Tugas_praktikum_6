// ===== Import library dan modul path =====
import express from "express";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

// ===== Dapatkan direktori saat ini =====
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ===== Inisialisasi aplikasi Express =====
const app = express();

// ===== Izinkan akses file statis dari folder "public" =====
app.use(express.static(join(__dirname, "public")));

// ===== Routing tanpa parameter =====
// Ketika user buka http://127.0.0.1:3000/home → tampilkan index.html
app.get("/home", (req, res) => {
  res.sendFile(join(__dirname, "public", "index.html"));
});

app.get("/about", (req, res) => {
  res.sendFile(join(__dirname, "public", "about.html"));
});

app.get("/hobi", (req, res) => {
  res.sendFile(join(__dirname, "public", "hobi.html"));
});

app.get("/kontak", (req, res) => {
  res.sendFile(join(__dirname, "public", "kontak.html"));
});

// ===== Routing dengan parameter =====
app.get("/mahasiswa/:nim", (req, res) => {
  const nim = req.params.nim;
  res.send(`Ini routing GET /mahasiswa/${nim} dengan NIM: ${nim}`);
});

// ===== Routing POST, PUT, DELETE =====
app.post("/mahasiswa", (req, res) => {
  res.send("Ini routing POST /mahasiswa untuk menambahkan mahasiswa baru");
});

app.put("/mahasiswa/:nim", (req, res) => {
  const nim = req.params.nim;
  res.send(`Ini routing PUT /mahasiswa/${nim} untuk memperbarui data mahasiswa`);
});

app.delete("/mahasiswa/:nim", (req, res) => {
  const nim = req.params.nim;
  res.send(`Ini routing DELETE /mahasiswa/${nim} untuk menghapus data mahasiswa`);
});

// ===== Jalankan server =====
const hostname = "127.0.0.1";
const port = 3000;

app.listen(port, hostname, () => {
  console.log(`🚀 Server running at http://${hostname}:${port}`);
});
