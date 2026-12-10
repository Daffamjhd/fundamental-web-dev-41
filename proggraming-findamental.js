/**
 * ============================================================================
 * SESI: PROGRAMMING FUNDAMENTAL (MENYIMPAN DATA, TEKS, TANGGAL & OPERATOR)
 * ============================================================================
 * Jembatan Keledai:
 * Gunakan 'const' sebagai pilihan utama. Baru ganti ke 'let' kalau nilainya
 * bakal berubah-ubah (seperti sisa stok, saldo, nyawa, atau penghitung loop).
 * ============================================================================
 */

// 1. [Situasi] Menyimpan data yang TETAP (daftar tarif, persentase pajak) -> const
const PAJAK = 0.11;

// 2. [Situasi] Menyimpan data yang BERUBAH-UBAH (saldo, stok, skor) -> let
let saldo = 100000;
saldo -= 25000; // dikurangi 25000 -> sekarang 75000

// 3. [Situasi] Menyisipkan variabel ke dalam teks + baris baru (\n) -> `...${}...`
const ringkasan = `Sisa Saldo Anda:\nRp${saldo} (PPN: ${PAJAK * 100}%)`;
console.log(ringkasan);

// 4. [Situasi] Mengubah teks dari prompt() menjadi angka agar bisa dihitung -> Number(...)
const teksDariPrompt = "4";
const jumlahBeli = Number(teksDariPrompt);
console.log("Hasil kali:", jumlahBeli * 15000);

// 5. [Situasi] Mengecek apakah user salah mengetik huruf saat diminta angka -> Number.isNaN(...)
const inputSalah = Number("abc");
if (Number.isNaN(inputSalah)) {
  console.log("Peringatan: Ketikan user bukan angka yang valid!");
}

// 6. [Situasi] Membersihkan spasi berlebih & menyamakan huruf besar/kecil -> .trim() & .toLowerCase()
const ketikanMenu = "   ExIt   ";
const apakahKeluar = ketikanMenu.trim().toLowerCase() === "exit";
console.log("User minta keluar?", apakahKeluar); // true

// 7. [Situasi] Mencatat jam saat ini atau menghitung selisih hari -> new Date()
const jamSekarang = new Date().toLocaleTimeString("id-ID");
const tglAcara = new Date("2026-12-24");
const tglBeli = new Date("2026-12-10");
const selisihHari = Math.floor((tglAcara - tglBeli) / (1000 * 60 * 60 * 24));
console.log(`Jam: ${jamSekarang} | Selisih menuju acara: ${selisihHari} hari`);

// 8. [Situasi] Mencari sisa pembagian untuk cek ganjil / genap / kelipatan -> % (Modulo)
const nomorPlat = 4826;
const apakahGenap = nomorPlat % 2 === 0;
console.log(`Apakah ${nomorPlat} genap?`, apakahGenap); // true

// 9. [Situasi] Menaikkan angka 1 poin: ++x (tambah dulu baru pakai) vs x++ (pakai dulu baru tambah)
let nomorAntrean = 10;
const pre = ++nomorAntrean;  // nomorAntrean naik jadi 11, pre dapat 11
const post = nomorAntrean++; // post dapat 11 dulu, baru nomorAntrean naik jadi 12
console.log({ pre, post, nomorAntreanAkhir: nomorAntrean });