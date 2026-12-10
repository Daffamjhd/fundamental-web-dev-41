/**
 * ============================================================================
 * SESI PANDUAN: RITUAL ANTI-BLANK & JEMBATAN KELEDAI SIMBOL JAVASCRIPT
 * ============================================================================
 * Baca file ini pertama kali setiap kamu menghadapi soal baru dan bingung
 * harus mulai mengetik dari mana.
 * ============================================================================
 */

/*
 * ----------------------------------------------------------------------------
 * 1. KENAPA SERING BLANK SAAT MENATAP LAYAR KOSONG?
 * ----------------------------------------------------------------------------
 * Memahami kode yang sudah jadi dan merakit kode dari nol memakai cara kerja
 * otak yang berbeda. Jangan memaksa otak menerjemahkan seluruh cerita soal
 * langsung menjadi kode JavaScript dalam satu lompatan.
 *
 * Gunakan RITUAL 4 LANGKAH ini setiap bertemu soal baru:
 *
 * Langkah 1 - TULIS KOMENTAR BAHASA INDONESIA DULU (Jangan Tulis Kode Dulu):
 *   Jawab 3 pertanyaan sederhana di dalam komentar:
 *   - Data awalnya apa?
 *   - Input yang ditanyakan & syarat pengecekannya apa?
 *   - Hasil akhirnya menampilkan apa?
 *
 * Langkah 2 - MULAI DARI "KATA BENDA" (Buat Wadah Datanya Dulu):
 *   - Satu angka berubah-ubah (kuota/saldo/poin) -> let poin = 100;
 *   - Daftar teks sederhana                      -> const daftarNama = [];
 *   - Daftar barang yang punya detail            -> const menu = [{ id: 1, nama: "Kopi", stok: 3 }];
 *
 * Langkah 3 - TANGKAP "KATA KUNCI PEMICU" DI SOAL:
 *   - "Minta input / tanyakan"    -> prompt(...)
 *   - "Jika / kalau / selain itu" -> if (...) { } else { } atau switch
 *   - "Ulangi / balik lagi"       -> while (true) { ... } + continue (ulang) + break (keluar)
 *   - "Masukkan ke daftar"        -> .push(...)
 *   - "Cari di daftar"            -> .find(...) atau .includes(...)
 *
 * Langkah 4 - CICIL DARI VERSI PALING KECIL:
 *   Munculkan 1 prompt() dulu -> tampilkan pakai alert().
 *   Kalau sudah jalan, baru tambahkan 1 if. Kalau sudah jalan, baru bungkus while (true).
 */

// --- KERANGKA KOSONG (Salin fungsi/komentar ini tiap mulai mengerjakan soal) ---
function kerangkaSoalBaru() {
  // LANGKAH 1 - DATA AWAL (Kata benda/angka apa yang disimpan?)

  // LANGKAH 2 - PERULANGAN & INPUT (Apa yang ditanyakan ke user?)

  // LANGKAH 3 - PENGECEKAN / VALIDASI (Kalau salah gimana? Kalau benar hitung apa?)

  // LANGKAH 4 - HASIL AKHIR (Apa yang ditampilkan di alert / console.log?)
}


/*
 * ----------------------------------------------------------------------------
 * 2. KAPAN HARUS PAKAI ${} (TEMPLATE LITERAL)?
 * ----------------------------------------------------------------------------
 * Anggap ${} seperti "lubang jendela" di tengah kalimat supaya tidak ribet
 * menyambung teks dengan tanda tambah (+) berulang-ulang.
 *
 * Dua Aturan Wajib ${}:
 * 1) Kapan dipakai: HANYA saat kamu menulis kalimat yang di tengahnya ingin
 *    disisipi isi variabel atau hitungan matematika (misal ${harga * jumlah}).
 *    Kalau kalimat murni tanpa variabel (misal "Product not found"), tidak perlu ${}.
 * 2) Syarat wajib: Kalimat WAJIB dibungkus tanda BACKTICK (`...`), yaitu tombol
 *    di pojok kiri atas keyboard (sebelah angka 1 / di bawah Esc), BUKAN tanda
 *    petik biasa ('...' atau "...").
 */

const nama = "Budi";
const umur = 20;

// Cara lama dengan tanda + (rawan lupa spasi):
const kalimatLama = "Halo " + nama + ", umur kamu " + umur + " tahun";

// Cara modern dengan backtick (`) dan ${} (lebih rapi, bisa enter baris baru dengan \n):
const kalimatModern = `Halo ${nama}, umur kamu ${umur} tahun.\nTahun depan: ${umur + 1} tahun`;

console.log(kalimatLama);
console.log(kalimatModern);


/*
 * ----------------------------------------------------------------------------
 * 3. KAMUS SIMBOL & TANDA KURUNG YANG SERING TERTUKAR
 * ----------------------------------------------------------------------------
 * - [ ... ] Kurung Siku    -> Daftar berurutan / Array: const buah = ["Apel", "Jeruk"];
 *                             atau mengambil indeks ke-0: buah[0]
 * - { ... } Kurung Kurawal -> Paket data berlabel / Object: { nama: "Kopi", harga: 20000 }
 *                             atau pembungkus blok kode if / while / function
 * - ( ... ) Kurung Biasa   -> Menjalankan fungsi: alert(...), prompt(...), Number(...)
 *                             atau menaruh syarat di if (...) dan while (...)
 *
 * - Number(...) -> Mengubah hasil ketikan prompt() (yang aslinya selalu teks/string)
 *                  menjadi angka supaya bisa dihitung.
 * - === (3 kali)-> Mengecek KESAMAAN di dalam if: if (pilihan === 1)
 * - =   (1 kali)-> Mengisi NILAI ke variabel: let pilihan = 1;
 */
