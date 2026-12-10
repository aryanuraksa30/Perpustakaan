// Logika peminjaman yang dipakai lebih dari satu aksi.

// Catat peminjaman, kurangi stok, push ke riwayat. Mengembalikan tanggal jatuh tempo (ISO).
function buatPinjaman(bukuId, anggotaId) {
  const h = hariIni();
  const tempo = tambahHari(h, LAMA_PINJAM);
  db.insert("peminjaman", bukuId, anggotaId, h, tempo);
  db.cari("buku", bukuId).stok -= 1;
  const nama = db.cari("anggota", anggotaId).nama;
  const judul = db.cari("buku", bukuId).judul;
  new Stack(db).push("⇄", "Peminjaman Buku", `${nama} · ${judul}`);
  return tempo;
}

// "YYYY-MM-DD" -> "DD-MM-YYYY"
function formatTempo(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}-${m}-${y}`;
}
