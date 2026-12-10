// Titik masuk: menggambar halaman dan menangani semua interaksi.

const view = { q: "", kategori: "", urut: "judul_asc", hal: 1 };
let pesanFlash = [];
let timerFlash = null;

function render(anchor) {
  const y = window.scrollY;
  const x = ambilDataDashboard(view);
  view.hal = x.katalog.halaman;

  document.getElementById("tanggal").textContent = tanggalHariIni();
  document.getElementById("flash").innerHTML = pesanFlash.length
    ? `<div class="flash-wrap">${pesanFlash.map(([kat, isi]) => `<div class="flash ${kat}">${esc(isi)}</div>`).join("")}</div>`
    : "";
  document.getElementById("konten").innerHTML =
    viewWelcome() +
    viewStatistik(x.stat) +
    viewKatalog(view, x.katalog, x.kategoriList) +
    `<div class="two-column">${viewPeminjaman(x.pinjaman)}${viewAnggota(x.anggota)}</div>` +
    `<div class="two-column">${viewQueue(x.antrean)}${viewStack(x.riwayat, x.jumlahRiwayat)}</div>` +
    viewPengingat(x.pengingat) +
    viewLaporan(x.laporan);
  document.getElementById("dialogs").innerHTML = viewDialogs(x.kategoriList, x.semuaAnggota, x.semuaBuku);

  // pesan flash hilang sendiri setelah 6 detik
  clearTimeout(timerFlash);
  if (pesanFlash.length) {
    timerFlash = setTimeout(() => {
      const f = document.querySelector(".flash-wrap");
      if (f) f.style.display = "none";
    }, 6000);
  }
  pesanFlash = [];

  const target = anchor && document.getElementById(anchor);
  if (target) target.scrollIntoView(); else window.scrollTo(0, y);
}

// Jalankan aksi data, simpan, lalu gambar ulang.
// Seperti versi Flask (redirect ke halaman utama), pencarian dan halaman katalog kembali ke awal.
function jalankan(hasil) {
  db.simpan();
  Object.assign(view, { q: "", kategori: "", urut: "judul_asc", hal: 1 });
  pesanFlash = [hasil.flash];
  render(hasil.anchor);
}

const dataForm = (form) => Object.fromEntries(new FormData(form).entries());

document.addEventListener("submit", (e) => {
  const form = e.target.closest("form[data-form]");
  if (!form) return;
  e.preventDefault();
  const id = parseInt(form.dataset.id, 10);
  switch (form.dataset.form) {
    case "katalog": {
      const f = dataForm(form);
      view.q = f.q; view.kategori = f.kategori; view.urut = f.urut; view.hal = 1;
      render("buku");
      break;
    }
    case "tambah-buku": jalankan(aksiTambahBuku(dataForm(form))); break;
    case "hapus-buku":
      if (confirm("Hapus buku ini?")) jalankan(aksiHapusBuku(id));
      break;
    case "tambah-anggota": jalankan(aksiTambahAnggota(dataForm(form))); break;
    case "pinjam": jalankan(aksiPinjam(dataForm(form))); break;
    case "kembali": jalankan(aksiKembali(id)); break;
    case "pop": jalankan(aksiPopRiwayat()); break;
  }
});

// filter kategori / urutan langsung berlaku saat diganti
document.addEventListener("change", (e) => {
  const form = e.target.closest("form[data-form=katalog]");
  if (form && e.target.tagName === "SELECT") form.requestSubmit();
});

document.addEventListener("click", (e) => {
  const buka = e.target.closest("[data-open]");
  if (buka) return document.getElementById(buka.dataset.open).showModal();
  const tutup = e.target.closest("[data-close]");
  if (tutup) return tutup.closest("dialog").close();
  const hal = e.target.closest("a[data-hal]");
  if (hal) {
    e.preventDefault();
    if (hal.classList.contains("off")) return;
    view.hal = parseInt(hal.dataset.hal, 10);
    render("buku");
    return;
  }
  const menu = e.target.closest("nav a");
  if (menu) {
    document.querySelectorAll("nav a").forEach((x) => x.classList.remove("active"));
    menu.classList.add("active");
  }
});

db.muat();
render();
