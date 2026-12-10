/**
 * ============================================================================
 * SESI: OBJECT-ORIENTED PROGRAMMING (OBJECT, CLASS, ENCAPSULATION & INHERITANCE)
 * ============================================================================
 * Jembatan Keledai:
 * - Object { key: value } mengelompokkan data yang saling berkaitan.
 * - Class adalah "cetakan biru" (blueprint) ketika kamu perlu membuat banyak
 *   objek sejenis yang memiliki aturan pengaman data dan fungsi sendiri.
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// A. TEKNIK AMAN MENGOLAH OBJECT
// ----------------------------------------------------------------------------

const pelanggan = {
  nama: "Siska",
  tier: "GOLD",
  profil: null, // sengaja kosong untuk contoh optional chaining
};

// 1. [Situasi] Membaca properti bersarang yang MUNGKIN kosong tanpa error -> ?. (Optional Chaining)
const kota = pelanggan.profil?.kota || "Domisili belum diatur";

// 2. [Situasi] Membongkar properti objek langsung menjadi variabel -> Destructuring
const { nama, tier } = pelanggan;
console.log(`${nama} (${tier}) - ${kota}`);

// 3. [Situasi] Mengambil daftar kunci/pasangan objek -> Object.keys() & Object.entries()
console.log("Daftar key pelanggan:", Object.keys(pelanggan));


// ----------------------------------------------------------------------------
// B. CLASS, ENCAPSULATION (#PRIVATE), STATIC & INHERITANCE (EXTENDS)
// ----------------------------------------------------------------------------

class Produk {
  // 4. [Situasi] Mengunci properti agar tidak bisa diubah sembarangan dari luar -> #privateField
  #harga = 0;

  // 5. [Situasi] Menghitung data milik class secara keseluruhan (tanpa 'new') -> static
  static totalDibuat = 0;

  constructor(kode, namaProduk, hargaAwal) {
    this.kode = kode;
    this.namaProduk = namaProduk;
    this.harga = hargaAwal; // Memicu validasi pada 'set harga'
    Produk.totalDibuat++;
  }

  // Getter: membaca data privat secara aman
  get harga() {
    return this.#harga;
  }

  // Setter: memvalidasi nilai baru sebelum disimpan ke #harga
  set harga(nominalBaru) {
    if (typeof nominalBaru !== "number" || nominalBaru <= 0) {
      throw new Error("Harga produk harus berupa angka lebih dari 0!");
    }
    this.#harga = nominalBaru;
  }

  hitungOngkir() {
    return 15000; // Produk fisik biasa kena ongkir Rp15.000
  }
}

// 6. [Situasi] Membuat class turunan dengan perilaku khusus -> extends & super()
class ProdukDigital extends Produk {
  constructor(kode, namaProduk, hargaAwal, ukuranMB) {
    super(kode, namaProduk, hargaAwal); // Wajib memanggil constructor induk lebih dulu
    this.ukuranMB = ukuranMB;
  }

  // Method Overriding: menimpa fungsi induk karena produk digital bebas ongkir
  hitungOngkir() {
    return 0;
  }
}

const bukuFisik = new Produk("P-01", "Buku Algoritma", 120000);
const ebook = new ProdukDigital("P-02", "E-Book JavaScript", 75000, 18);

console.log("Total produk terdaftar:", Produk.totalDibuat); // 2
console.log("Ongkir fisik vs digital:", bukuFisik.hitungOngkir(), ebook.hitungOngkir()); // 15000, 0

// 7. [Situasi] Mengecek apakah objek dibuat dari cetakan class tertentu -> instanceof
console.log("Apakah ebook adalah ProdukDigital?", ebook instanceof ProdukDigital); // true