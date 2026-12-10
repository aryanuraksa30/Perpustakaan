// Aksi buku. Setiap aksi mengembalikan { flash: [kategori, pesan], anchor }.

function aksiTambahBuku(f) {
  const judul = (f.judul || "").trim();
  const penulis = (f.penulis || "").trim();
  const kategori = (f.kategori || "").trim();
  const jumlah = parseInt(f.jumlah, 10) || 0;
  if (!(judul && penulis && kategori) || jumlah < 1) {
    return { flash: ["error", "Data buku belum lengkap."], anchor: "buku" };
  }
  db.insert("buku", judul, penulis, kategori, jumlah, jumlah);
  new Stack(db).push("＋", "Buku Baru", `${judul} · ${penulis}`);
  return { flash: ["ok", `Buku “${judul}” ditambahkan.`], anchor: "buku" };
}

function aksiHapusBuku(bukuId) {
  const buku = db.cari("buku", bukuId);
  let flash;
  if (!buku) {
    flash = ["error", "Buku tidak ditemukan."];
  } else if (sequentialSearch(db.baris("peminjaman"), bukuId, (p) => (p.tgl_kembali ? null : p.buku_id))[0] !== -1) {
    flash = ["error", "Buku sedang dipinjam, tidak bisa dihapus."];
  } else {
    db.hapusBuku(bukuId);
    new Stack(db).push("✕", "Buku Dihapus", buku.judul);
    flash = ["ok", `Buku “${buku.judul}” dihapus.`];
  }
  return { flash, anchor: "buku" };
}
