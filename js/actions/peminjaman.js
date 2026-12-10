// Peminjaman buku (dengan antrean Queue) dan pengembalian.

function aksiPinjam(f) {
  const anggotaId = parseInt(f.anggota_id, 10);
  const bukuId = parseInt(f.buku_id, 10);
  const anggota = db.cari("anggota", anggotaId);
  const buku = db.cari("buku", bukuId);
  const antrean = new Queue(db);
  let flash;
  if (!anggota || !buku) {
    flash = ["error", "Anggota atau buku tidak ditemukan."];
  } else if (sequentialSearch(db.baris("peminjaman"), `${anggotaId}|${bukuId}`,
    (p) => (p.tgl_kembali ? null : `${p.anggota_id}|${p.buku_id}`))[0] !== -1) {
    flash = ["error", `${anggota.nama} sedang meminjam buku ini.`];
  } else if (db.baris("peminjaman").filter((p) => p.anggota_id === anggotaId && !p.tgl_kembali).length >= MAKS_PINJAM) {
    flash = ["error", `Maksimal ${MAKS_PINJAM} buku dipinjam sekaligus.`];
  } else if (buku.stok > 0) {
    const tempo = buatPinjaman(bukuId, anggotaId);
    flash = ["ok", `${anggota.nama} meminjam “${buku.judul}”. Jatuh tempo ${formatTempo(tempo)}.`];
  } else if (antrean.sudahAntre(bukuId, anggotaId)) {
    flash = ["error", `${anggota.nama} sudah ada di antrean buku ini.`];
  } else {
    antrean.enqueue(bukuId, anggotaId);
    new Stack(db).push("⏳", "Masuk Antrean", `${anggota.nama} · ${buku.judul}`);
    flash = ["info", `Stok “${buku.judul}” habis, ${anggota.nama} masuk antrean.`];
  }
  return { flash, anchor: "peminjaman" };
}

function aksiKembali(pinjamId) {
  const p = db.cari("peminjaman", pinjamId);
  if (!p || p.tgl_kembali) {
    return { flash: ["error", "Data peminjaman aktif tidak ditemukan."], anchor: "peminjaman" };
  }
  const buku = db.cari("buku", p.buku_id);
  const anggota = db.cari("anggota", p.anggota_id);

  const telat = Math.max(selisihHari(hariIni(), p.jatuh_tempo), 0);
  const denda = telat * DENDA_PER_HARI;
  p.tgl_kembali = hariIni();
  p.denda = denda;
  buku.stok += 1;
  new Stack(db).push("↩", "Pengembalian Buku", `${anggota.nama} · ${buku.judul}`);
  let pesan = `“${buku.judul}” dikembalikan oleh ${anggota.nama}.`;
  if (telat) pesan += ` Terlambat ${telat} hari, denda ${fRupiah(denda)}.`;

  const depan = new Queue(db).dequeue(p.buku_id); // dequeue: orang pertama di antrean
  if (depan) {
    buatPinjaman(p.buku_id, depan.anggota_id);
    pesan += ` Langsung dipinjamkan ke ${db.cari("anggota", depan.anggota_id).nama} dari antrean.`;
  }
  return { flash: ["ok", pesan], anchor: "peminjaman" };
}
