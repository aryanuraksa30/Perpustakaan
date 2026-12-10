// Pengingat pengembalian dan laporan.

function viewPengingat(pengingat) {
  return `
<section id="pengembalian" class="panel return-banner">
    <div>
        <h2>📅 Pengingat Pengembalian</h2>
        <p>Ada <b>${pengingat} buku</b> yang harus dikembalikan dalam 3 hari ke depan (termasuk yang terlambat).
           Lama pinjam ${LAMA_PINJAM} hari, denda ${fRupiah(DENDA_PER_HARI)}/hari.</p>
    </div>
    <a href="#peminjaman"><button class="outline" type="button">Lihat Peminjaman →</button></a>
</section>`;
}

function viewLaporan(l) {
  const item = (label, nilai) => `<div class="laporan-item"><small>${label}</small><b>${nilai}</b></div>`;
  return `
<section id="laporan" class="panel">
    <div class="panel-head">
        <div>
            <h2>▧ Laporan</h2>
            <p>Ringkasan seluruh transaksi peminjaman</p>
        </div>
    </div>
    <div class="laporan-grid">
        ${item("Total Peminjaman", fAngka(l.total))}
        ${item("Sudah Dikembalikan", fAngka(l.kembali))}
        ${item("Sedang Dipinjam", fAngka(l.aktif))}
        ${item("Terlambat", fAngka(l.terlambat))}
        ${item("Total Denda", fRupiah(l.denda))}
    </div>
</section>`;
}
