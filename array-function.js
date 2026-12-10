/**
 * ============================================================================
 * SESI: ARRAY & FUNCTION (MENGOLAH DAFTAR & MEMBUNGKUS RUMUS)
 * ============================================================================
 * Jembatan Keledai:
 * - Array selalu memakai kurung siku [ ]. Kuasai 7 "jurus titik" di bawah ini
 *   untuk menambah, menghapus, mencari, menyaring, dan menjumlahkan data.
 * - Function membungkus logika agar rapi, mudah dites, dan bisa dipakai ulang.
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// A. 7 JURUS TITIK ARRAY YANG PALING SERING DIPAKAI
// ----------------------------------------------------------------------------

// 1. [Situasi] Menambah ke belakang (.push) & Menghapus paling belakang (.pop -> Undo/Stack)
const keranjang = ["Kopi", "Roti"];
keranjang.push("Susu");              // ["Kopi", "Roti", "Susu"]
const batalItem = keranjang.pop();   // "Susu" dihapus, sisa ["Kopi", "Roti"]

// 2. [Situasi] Mengambil & menghapus antrean paling depan (.shift -> Antrean/Queue)
const pertamaDilayani = keranjang.shift(); // "Kopi" keluar, sisa ["Roti"]
console.log({ batalItem, pertamaDilayani, sisaKeranjang: keranjang });

// 3. [Situasi] Mengecek apakah nilai sederhana ada di dalam array -> .includes(...)
const kodeValid = ["A1", "A2", "A3"];
console.log("Apakah A2 ada?", kodeValid.includes("A2")); // true

// Contoh data katalog objek untuk jurus 4 - 7:
const katalog = [
  { id: 1, nama: "Keyboard", harga: 350000, stok: 4 },
  { id: 2, nama: "Mouse", harga: 150000, stok: 0 },
  { id: 3, nama: "Monitor", harga: 1500000, stok: 2 },
];

// 4. [Situasi] Mencari 1 OBJEK spesifik di dalam array -> .find(...)
//    (Mengembalikan objeknya jika ketemu, atau undefined jika tidak ada)
const cariId1 = katalog.find((barang) => barang.id === 1);
console.log("Hasil .find():", cariId1);

// 5. [Situasi] Menyaring BEBERAPA item yang memenuhi syarat -> .filter(...)
const barangReady = katalog.filter((barang) => barang.stok > 0);
console.log("Hasil .filter() stok > 0:", barangReady);

// 6. [Situasi] Mengubah bentuk setiap elemen (misal jadi teks daftar menu) -> .map(...)
const teksDaftarMenu = katalog
  .map((b) => `${b.id}. ${b.nama} - Rp${b.harga} (Stok: ${b.stok})`)
  .join("\n");
console.log("Hasil .map() untuk prompt:\n" + teksDaftarMenu);

// 7. [Situasi] Menjumlahkan seluruh angka di dalam array menjadi 1 nilai -> .reduce(..., 0)
const totalNilaiBarangReady = barangReady.reduce((total, b) => total + b.harga, 0);
console.log("Total harga barang ready:", totalNilaiBarangReady);

// [Tambahan Penting] Menyalin array agar array asli tidak ikut berubah (Immutability) -> [...arr]
const salinanAman = [...katalog];


// ----------------------------------------------------------------------------
// B. FUNCTION, CLOSURE, CURRYING & REKURSI
// ----------------------------------------------------------------------------

// 8. [Situasi] Fungsi ringkas dengan nilai parameter cadangan (Default Parameter)
const hitungTotal = (harga, qty = 1) => harga * qty;
console.log("Default qty=1:", hitungTotal(50000));    // 50000
console.log("Isi qty=3:", hitungTotal(50000, 3));     // 150000

// 9. [Situasi] Menerima banyak argumen sekaligus menjadi array -> Rest Parameters (...items)
const gabungPesanan = (pembeli, ...daftarMenu) => `${pembeli} memesan: ${daftarMenu.join(", ")}`;

// 10. [Situasi] Closure & Currying -> Fungsi pembuat rumus pajak khusus: f(rate)(nominal)
const buatKalkulatorPajak = (persenPajak) => (nominal) => Math.round(nominal * (1 + persenPajak));
const tambahPPN11 = buatKalkulatorPajak(0.11);
console.log("Harga + PPN 11%:", tambahPPN11(100000)); // 111000

// 11. [Situasi] Rekursi -> Fungsi yang memanggil dirinya sendiri sampai mencapai batas berhenti (Base Case)
function faktorial(n) {
  if (n <= 1) return 1; // Base case wajib agar tidak berputar selamanya
  return n * faktorial(n - 1);
}
console.log("Faktorial 5! =", faktorial(5)); // 120