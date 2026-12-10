// Tampilan struktur data: antrean (Queue) dan riwayat (Stack).

function viewQueue(antrean) {
  const isi = antrean.length ? antrean.map((a, i) => `
        <div class="queue-item">
            <span class="queue-number">${String(i + 1).padStart(2, "0")}</span>
            <div>
                <b>${esc(a.nama)}</b>
                <small>Menunggu: ${esc(a.judul)}</small>
            </div>
            <span class="status waiting">Menunggu</span>
        </div>`).join("") : '<p class="empty">Tidak ada antrean.</p>';
  return `
<section id="queue" class="panel">
    <div class="panel-head">
        <div>
            <h2>⏳ Antrean Peminjaman - Queue</h2>
            <p>First In First Out (FIFO)</p>
        </div>
        <span class="counter">${antrean.length} antrean</span>
    </div>
    <div class="queue-items">${isi}
    </div>
    <div class="structure-note">
        <span>FIFO · Enqueue saat stok habis / Dequeue saat buku dikembalikan</span>
    </div>
</section>`;
}

function viewStack(riwayat, jumlah) {
  const isi = riwayat.length ? riwayat.map((r, i) => `
        <div class="stack-item ${i === 0 ? "top-stack" : ""}">
            <span class="stack-icon">${esc(r.ikon)}</span>
            <div>
                <b>${esc(r.judul)}</b>
                <small>${esc(r.detail)}</small>
            </div>
            <time>${fJam(r.waktu)}</time>
        </div>`).join("") : '<p class="empty">Riwayat kosong.</p>';
  return `
<section id="stack" class="panel">
    <div class="panel-head">
        <div>
            <h2>🗂 Riwayat Aktivitas - Stack</h2>
            <p>Last In First Out (LIFO)</p>
        </div>
        <span class="counter purple-counter">${jumlah} aktivitas</span>
    </div>
    <div class="stack-items">${isi}
    </div>
    <div class="structure-note purple-note">
        <span>LIFO · Push / Pop</span>
        <form data-form="pop">
            <button class="btn-mini" type="submit">Pop teratas</button>
        </form>
    </div>
</section>`;
}
