// Aksi anggota.

function aksiTambahAnggota(f) {
  const nama = (f.nama || "").trim();
  let tipe = f.tipe || "Mahasiswa";
  if (tipe !== "Mahasiswa" && tipe !== "Umum") tipe = "Umum";
  if (!nama) return { flash: ["error", "Nama anggota wajib diisi."], anchor: "anggota" };
  const a = tambahAnggota(nama, tipe);
  new Stack(db).push("＋", "Anggota Baru", `${nama} · ${a.kode}`);
  return { flash: ["ok", `Anggota ${nama} (${a.kode}) terdaftar.`], anchor: "anggota" };
}
