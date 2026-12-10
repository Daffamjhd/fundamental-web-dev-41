/**
 * ============================================================================
 * SESI: ADVANCED JAVASCRIPT (JSON, ERROR HANDLING, PROMISE & ASYNC/AWAIT)
 * ============================================================================
 * Jembatan Keledai:
 * - JSON.parse     -> Membongkar TEKS JSON menjadi Objek/Array JavaScript.
 * - JSON.stringify -> Mengubah Objek/Array menjadi TEKS rapi (wajib dipakai saat
 *                     menampilkan objek di alert() agar tidak muncul [object Object]).
 * - try...catch    -> Jaring pengaman supaya aplikasi tidak mati/crash saat error.
 * - async / await  -> Menunggu proses berjeda (Promise/API) selesai dengan rapi.
 * ============================================================================
 */

// 1. [Situasi] Mengubah teks JSON dari API/soal menjadi array atau objek JS -> JSON.parse(...)
const teksJsonKatalog = '[{"kode":"K-1","nama":"Kopi Arabika","harga":35000}]';
const daftarProduk = JSON.parse(teksJsonKatalog);

// 2. [Situasi] Mengubah objek JS menjadi teks rapi berindentasi 2 spasi -> JSON.stringify(obj, null, 2)
const strukObjek = {
  status: "BERHASIL",
  pembeli: "Dimas",
  item: daftarProduk[0].nama,
  total: daftarProduk[0].harga,
};
const teksStrukRapi = JSON.stringify(strukObjek, null, 2);
console.log("Hasil JSON.stringify:\n" + teksStrukRapi);

// 3. [Situasi] Membuat simulasi proses server/pembayaran yang butuh waktu -> new Promise(...)
function prosesPembayaranServer(tagihan, saldoUser) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (saldoUser < tagihan) {
        // reject() akan otomatis dilempar ke blok catch
        reject(new Error(`Saldo kurang Rp${tagihan - saldoUser}!`));
      } else {
        // resolve() mengirim hasil sukses ke await
        resolve({ kodeRef: "PAY-2026-OK", sisaSaldo: saldoUser - tagihan });
      }
    }, 200);
  });
}

// 4. [Situasi] Menjalankan Promise secara rapi + menangkap error -> async/await & try...catch...finally
//    INGAT: Kata 'await' HANYA boleh ditulis di dalam fungsi yang diberi kata 'async'!
async function jalankanCheckout(saldo) {
  try {
    if (typeof saldo !== "number" || Number.isNaN(saldo)) {
      // throw new Error() langsung melompat ke blok catch
      throw new Error("Input saldo tidak valid!");
    }

    const hasil = await prosesPembayaranServer(35000, saldo);
    console.log("Transaksi Sukses:", JSON.stringify(hasil));
  } catch (err) {
    console.log("Transaksi Gagal (tertangkap di catch):", err.message);
  } finally {
    console.log("--- Sesi checkout ditutup (finally selalu jalan) ---");
  }
}

// Uji skenario berhasil dan skenario gagal:
jalankanCheckout(50000);
jalankanCheckout(10000);

/*
 * 5. [Catatan Tambahan] Memecah Kode ke Banyak File (ES Modules):
 *    - Di file penyedia (misal rumus.js) : export function tambah(a, b) { return a + b; }
 *    - Di file pemakai  (misal main.js)  : import { tambah } from "./rumus.js";
 *    - Jika dipakai di HTML tanpa bundler: <script type="module" src="./main.js"></script>
 */