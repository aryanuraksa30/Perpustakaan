// Mengumpulkan data untuk halaman utama (setara route dashboard versi Flask).

// Urutkan menaik dengan insertion sort buatan sendiri; mengembalikan array yang sama.
function diurutkan(data, kunci) {
  insertionSort(data, kunci, true);
  return data;
}

function ambilDataDashboard(view) {
  const h = hariIni();
  const d = {};
  TABEL.forEach((nama) => { d[nama] = db.baris(nama); });
  const aktif = d.peminjaman.filter((p) => !p.tgl_kembali);

  const stat = {
    judul: d.buku.length,
    total: d.buku.reduce((t, b) => t + b.total, 0),
    tersedia: d.buku.reduce((t, b) => t + b.stok, 0),
    anggota: d.anggota.length,
    dipinjam: aktif.length,
  };
  stat.persen = stat.total ? bulat(stat.tersedia * 100 / stat.total) : 0;

  const pinjaman = d.peminjaman.slice(-5).reverse().map((r) => {
    const [status, kelas] = statusPinjam(r, h);
    return {
      id: r.id, nama: db.cari("anggota", r.anggota_id).nama, judul: db.cari("buku", r.buku_id).judul,
      tgl: r.tgl_pinjam, status, kelas, aktif: !r.tgl_kembali,
    };
  });

  const laporan = {
    total: d.peminjaman.length,
    kembali: d.peminjaman.length - aktif.length,
    aktif: stat.dipinjam,
    terlambat: aktif.filter((p) => p.jatuh_tempo < h).length,
    denda: d.peminjaman.reduce((t, p) => t + p.denda, 0),
  };
  const pengingat = aktif.filter((p) => p.jatuh_tempo <= tambahHari(h, 3)).length;

  const stack = new Stack(db);
  return {
    stat, pinjaman, laporan, pengingat,
    katalog: queryKatalog(view),
    kategoriList: diurutkan([...new Set(d.buku.map((b) => b.kategori))], (k) => k),
    anggota: d.anggota.slice(-5).reverse(),
    antrean: new Queue(db).items(),
    riwayat: stack.teratas(5),
    jumlahRiwayat: stack.size(),
    semuaBuku: diurutkan(d.buku.slice(), (b) => b.judul.toLowerCase()),
    semuaAnggota: diurutkan(d.anggota.slice(), (a) => a.nama.toLowerCase()),
  };
}

function tanggalHariIni() {
  const t = new Date();
  return `${HARI[(t.getDay() + 6) % 7]}, ${t.getDate()} ${BULAN[t.getMonth()]} ${t.getFullYear()}`;
}
