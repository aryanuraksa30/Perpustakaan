// Penyimpanan data di localStorage browser (pengganti SQLite) + data contoh.
// Tabel: buku, anggota, peminjaman, antrean (Queue), riwayat (Stack).
const TABEL = ["buku", "anggota", "peminjaman", "antrean", "riwayat"];

const db = {
  tabel: null,   // tabel -> DaftarArray berisi record, selalu urut menurut id
  seq: null,     // penghitung id per tabel

  muat() {
    try {
      const mentah = localStorage.getItem(KUNCI_PENYIMPANAN);
      if (mentah) {
        const d = JSON.parse(mentah);
        if (TABEL.every((t) => Array.isArray(d[t])) && d.seq) {
          this.seq = d.seq;
          this.tabel = {};
          TABEL.forEach((t) => {
            this.tabel[t] = new DaftarArray();
            d[t].forEach((r) => this.tabel[t].tambah(jadiRecord(t, r)));
          });
          return;
        }
      }
    } catch (e) { /* localStorage tidak tersedia / data rusak: mulai baru */ }
    this.seq = {};
    this.tabel = {};
    TABEL.forEach((t) => { this.tabel[t] = new DaftarArray(); this.seq[t] = 0; });
    seed(this);
    this.simpan();
  },

  simpan() {
    const d = { seq: this.seq };
    TABEL.forEach((t) => { d[t] = this.tabel[t].isi(); });
    try { localStorage.setItem(KUNCI_PENYIMPANAN, JSON.stringify(d)); } catch (e) { /* abaikan */ }
  },

  // Salinan isi tabel sebagai array biasa (untuk dibaca/disaring).
  baris(tabel) { return this.tabel[tabel].isi(); },

  // Tambah record (diisi urut sesuai kolom tabel). id naik otomatis. Mengembalikan record baru.
  insert(tabel, ...kolom) {
    const row = new RECORD[tabel](++this.seq[tabel], ...kolom);
    this.tabel[tabel].tambah(row);
    return row;
  },

  // Posisi baris dengan id tertentu (binary search; tabel selalu urut id), -1 bila tidak ada.
  posisi(tabel, id) {
    return binarySearch(this.baris(tabel), id, (r) => r.id)[0];
  },

  cari(tabel, id) {
    const pos = this.posisi(tabel, id);
    return pos === -1 ? null : this.tabel[tabel].ambil(pos);
  },

  hapus(tabel, id) {
    const pos = this.posisi(tabel, id);
    if (pos !== -1) this.tabel[tabel].hapus(pos);
  },

  // Hapus semua baris yang cocok (dari belakang supaya indeks tidak bergeser).
  hapusJika(tabel, cocok) {
    const daftar = this.tabel[tabel];
    for (let i = daftar.n - 1; i >= 0; i--) if (cocok(daftar.ambil(i))) daftar.hapus(i);
  },

  // Hapus buku beserta peminjaman & antreannya (seperti ON DELETE CASCADE).
  hapusBuku(id) {
    this.hapus("buku", id);
    this.hapusJika("peminjaman", (p) => p.buku_id === id);
    this.hapusJika("antrean", (a) => a.buku_id === id);
  },

  // Kembalikan semua data ke data contoh.
  reset() {
    try { localStorage.removeItem(KUNCI_PENYIMPANAN); } catch (e) { /* abaikan */ }
    this.muat();
  },
};

function tambahAnggota(nama, tipe) {
  const a = db.insert("anggota", null, nama, tipe);
  a.kode = `AGT-${String(a.id).padStart(5, "0")}`;
  return a;
}

// Data contoh, dipakai saat penyimpanan masih kosong.
function seed(d) {
  [["Atomic Habits", "James Clear", "Pengembangan Diri", 12, 11],
   ["Filosofi Teras", "Henry Manampiring", "Filsafat", 8, 8],
   ["The Psychology of Money", "Morgan Housel", "Keuangan", 5, 5],
   ["Laut Bercerita", "Leila S. Chudori", "Novel", 1, 0]]
    .forEach(([judul, penulis, kategori, total, stok]) =>
      d.insert("buku", judul, penulis, kategori, total, stok));

  [["Budi Santoso", "Umum"], ["Siti Nurhaliza", "Mahasiswa"], ["Andi Pratama", "Mahasiswa"],
   ["Rina Amelia", "Mahasiswa"], ["Doni Saputra", "Umum"], ["Putri Lestari", "Mahasiswa"]]
    .forEach(([nama, tipe]) => tambahAnggota(nama, tipe));

  const h = hariIni();
  [[4, 1, tambahHari(h, -10), null],
   [2, 2, tambahHari(h, -6), tambahHari(h, -1)],
   [1, 3, h, null]]
    .forEach(([bukuId, anggotaId, pinjam, kembali]) =>
      d.insert("peminjaman", bukuId, anggotaId, pinjam, tambahHari(pinjam, LAMA_PINJAM), kembali, 0));

  const q = new Queue(d);
  [4, 5, 6].forEach((anggotaId) => q.enqueue(4, anggotaId));
  const s = new Stack(d);
  s.push("⇄", "Peminjaman Buku", "Andi Pratama · Atomic Habits", `${h} 08:15:00`);
  s.push("＋", "Anggota Baru", "Rina Amelia · AGT-00004", `${h} 09:30:00`);
  s.push("↩", "Pengembalian Buku", "Siti Nurhaliza · Filosofi Teras", `${h} 10:42:00`);
}
