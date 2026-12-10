// Fungsi bantu umum (tanpa akses data).

const pad2 = (n) => String(n).padStart(2, "0");

// Date -> "YYYY-MM-DD" (zona waktu lokal)
function isoTanggal(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function hariIni() { return isoTanggal(new Date()); }

// "YYYY-MM-DD" + n hari -> "YYYY-MM-DD"
function tambahHari(iso, n) {
  const [y, m, d] = iso.split("-").map(Number);
  return isoTanggal(new Date(y, m - 1, d + n));
}

// Selisih hari antara dua tanggal ISO (a - b)
function selisihHari(a, b) {
  const [ya, ma, da] = a.split("-").map(Number);
  const [yb, mb, db_] = b.split("-").map(Number);
  return Math.round((Date.UTC(ya, ma - 1, da) - Date.UTC(yb, mb - 1, db_)) / 86400000);
}

// "YYYY-MM-DD HH:MM:SS"
function sekarang() {
  const d = new Date();
  return `${isoTanggal(d)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

// Pembulatan ke bilangan genap terdekat saat tepat .5 (seperti round() Python)
function bulat(x) {
  const lantai = Math.floor(x), sisa = x - lantai;
  if (sisa < 0.5) return lantai;
  if (sisa > 0.5) return lantai + 1;
  return lantai % 2 === 0 ? lantai : lantai + 1;
}

// Label dan kelas CSS status sebuah peminjaman.
function statusPinjam(p, hari) {
  if (p.tgl_kembali) return ["Dikembalikan", "returned"];
  if (p.jatuh_tempo < hari) return ["Terlambat", "late"];
  return ["Dipinjam", "borrowed"];
}

// Daftar nomor halaman untuk pagination; null = titik-titik (…).
function daftarHalaman(saatIni, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const kandidat = [...new Set([1, total, saatIni - 1, saatIni, saatIni + 1])]
    .filter((p) => p >= 1 && p <= total);
  insertionSort(kandidat, (p) => p);
  const hasil = [];
  let sebelumnya = 0;
  for (const p of kandidat) {
    if (p - sebelumnya > 1) hasil.push(null);
    hasil.push(p);
    sebelumnya = p;
  }
  return hasil;
}

// ---------- Pemformat tampilan ----------
const esc = (s) => String(s).replace(/[&<>"']/g,
  (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fAngka = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const fRupiah = (n) => "Rp" + fAngka(n);
const fTgl = (iso) => {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${pad2(d)} ${BULAN_PENDEK[m - 1]} ${y}`;
};
const fJam = (waktu) => waktu.slice(11, 16);
const fInisial = (nama) => nama.split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0]).join("").toUpperCase();
