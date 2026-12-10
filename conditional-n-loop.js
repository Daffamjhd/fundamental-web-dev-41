/**
 * ============================================================================
 * SESI: CONDITIONAL & LOOP STATEMENTS (PERCABANGAN & PERULANGAN)
 * ============================================================================
 * Jembatan Keledai:
 * - Conditional = Polisi lalu lintas yang mengarahkan jalan sesuai syarat.
 * - Loop        = Mesin pemutar yang terus mengulang selama syaratnya masih benar.
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// A. PERCABANGAN (MENGAMBIL KEPUTUSAN)
// ----------------------------------------------------------------------------

const jumlahDiminta = 3;
const stokTersedia = 5;

// 1. [Situasi] Mengecek syarat rentang angka / gabungan kondisi -> if...else if...else
if (jumlahDiminta <= 0) {
  console.log("Jumlah harus minimal 1.");
} else if (jumlahDiminta > stokTersedia) {
  console.log("Stok tidak cukup!");
} else {
  console.log("Stok aman, lanjut ke pembayaran.");
}

// 2. [Situasi] Mencocokkan 1 variabel dengan pilihan kata/kode pasti -> switch...case
const kodeTier = "GOLD";
let persenDiskon = 0;

switch (kodeTier) {
  case "PLATINUM":
    persenDiskon = 0.15;
    break; // WAJIB pakai break agar tidak lanjut mengeksekusi case di bawahnya
  case "GOLD":
    persenDiskon = 0.10;
    break;
  default:
    persenDiskon = 0;
}
console.log("Diskon member:", persenDiskon);

// 3. [Situasi] if...else singkat 1 baris untuk menentukan teks/label -> syarat ? benar : salah (Ternary)
const skorUjian = 82;
const statusLulus = skorUjian >= 75 ? "LULUS" : "REMEDIAL";
console.log("Status:", statusLulus);

// 4. [Situasi] Operator Logika:
//    - && (DAN)  : Semua syarat wajib benar
//    - || (ATAU) : Salah satu benar sudah cukup (juga dipakai memberi nilai cadangan!)
//    - !  (NOT)  : Membalikkan kondisi ("Kalau TIDAK ada...")
const inputNama = ""; // String kosong ("") bersifat Falsy
const namaPemesan = inputNama || "Tamu Umum"; // Short-circuiting nilai default

const produkDicari = undefined;
if (!produkDicari) {
  console.log(`Halo ${namaPemesan}, produk yang dicari tidak ditemukan!`);
}


// ----------------------------------------------------------------------------
// B. PERULANGAN (MENGULANG PROSES)
// ----------------------------------------------------------------------------

// 5. [Situasi] Mengulang menu prompt() terus sampai input benar atau user keluar -> while (true)
//    - continue : Lompat balik ke awal while (dipakai saat input user salah)
//    - break    : Keluar paksa dari while (dipakai saat selesai atau klik Cancel)
function contohAlurMenuPrompt() {
  while (true) {
    const ketikan = prompt("Masukkan jumlah tiket (1-5) atau ketik 'exit':");

    if (ketikan === null || ketikan.trim().toLowerCase() === "exit") {
      alert("Keluar dari menu.");
      break; // Hentikan loop
    }

    const tiket = Number(ketikan);
    if (Number.isNaN(tiket) || tiket < 1 || tiket > 5) {
      alert("Jumlah tidak valid, silakan ulangi!");
      continue; // Balik lagi ke prompt di atas
    }

    alert(`Berhasil memesan ${tiket} tiket!`);
    break;
  }
}

// 6. [Situasi] Membaca seluruh isi Array satu per satu dari awal sampai akhir -> for...of
const daftarKota = ["Bandung", "Tangerang", "Surabaya"];
for (const kota of daftarKota) {
  console.log("Cabang:", kota);
}

// 7. [Situasi] Mengulang dengan hitungan angka terukur (misal membuat pola baris 1 s.d. 4) -> for klasik
for (let baris = 1; baris <= 4; baris++) {
  console.log(`Baris ke-${baris}`);
}