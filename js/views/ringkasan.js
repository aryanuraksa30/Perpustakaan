// Bagian atas halaman: sambutan dan kartu statistik.

function viewWelcome() {
  return `
<section id="dashboard" class="welcome">
    <div>
        <p class="eyebrow">DASHBOARD PERPUSTAKAAN</p>
        <h1>Selamat Datang, Admin! 👋</h1>
        <p>Kelola buku, anggota, dan peminjaman dalam satu tempat.</p>
    </div>
    <div class="welcome-art">📚 📖 ✨</div>
</section>`;
}

function viewStatistik(stat) {
  const kartu = (warna, ikon, label, nilai, ket) => `
    <article class="stat-card ${warna}">
        <div class="stat-icon">${ikon}</div>
        <div>
            <small>${label}</small>
            <h2>${fAngka(nilai)}</h2>
            <p>${ket}</p>
        </div>
    </article>`;
  return `
<section class="stats">
${kartu("blue", "📚", "Total Buku", stat.total, `${fAngka(stat.judul)} judul`)}
${kartu("green", "👥", "Total Anggota", stat.anggota, "Terdaftar")}
${kartu("orange", "📋", "Sedang Dipinjam", stat.dipinjam, "Aktif saat ini")}
${kartu("purple", "✓", "Buku Tersedia", stat.tersedia, `${stat.persen}% dari total buku`)}
</section>`;
}
