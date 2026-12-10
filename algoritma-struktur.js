/**
 * ============================================================================
 * SESI: ALGORITMA & STRUKTUR DATA (SET, MAP, STACK, QUEUE, SORT & SEARCH)
 * ============================================================================
 * Jembatan Keledai:
 * - Pakai Set   -> Saat ingin menolak data/nama duplikat dengan cepat O(1).
 * - Pakai Map   -> Saat butuh kamus pencarian instan Kode -> Data O(1).
 * - Pakai Stack -> Saat butuh fitur UNDO / tombol Back (Masuk Terakhir, Keluar Pertama).
 * - Pakai Queue -> Saat butuh antrean adil (Masuk Pertama, Keluar Pertama).
 * ============================================================================
 */

// 1. [Situasi] Mencegah nama/kode kembar masuk dua kali O(1) -> Set
const daftarHadir = new Set();
daftarHadir.add("budi");
if (daftarHadir.has("budi")) {
  console.log("Set: Budi sudah absen sebelumnya!");
}

// 2. [Situasi] Menyimpan kamus pasangan Kunci -> Nilai dengan akses O(1) -> Map
const gudangMap = new Map([
  ["SKU-01", { nama: "Headset", stok: 8 }],
  ["SKU-02", { nama: "Webcam", stok: 3 }],
]);
console.log("Map get SKU-02:", gudangMap.get("SKU-02"));

// 3. [Situasi] Fitur UNDO (LIFO - Last In, First Out) -> Stack O(1)
class UndoStack {
  constructor() {
    this.items = [];
  }
  push(aksi) {
    this.items.push(aksi); // O(1)
  }
  pop() {
    return this.items.pop(); // O(1) ambil aksi paling terakhir
  }
  peek() {
    return this.items[this.items.length - 1]; // O(1) intip tanpa menghapus
  }
}

const riwayatEdit = new UndoStack();
riwayatEdit.push("Ketik Judul");
riwayatEdit.push("Hapus Paragraf");
console.log("Undo aksi terakhir:", riwayatEdit.pop()); // "Hapus Paragraf"

// 4. [Situasi] Antrean Murni O(1) tanpa pergeseran indeks array.shift() -> Linked List Queue (FIFO)
class ListNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedQueue {
  constructor() {
    this.head = null; // Depan
    this.tail = null; // Belakang
  }
  enqueue(item) {
    const nodeBaru = new ListNode(item);
    if (!this.tail) {
      this.head = this.tail = nodeBaru;
      return;
    }
    this.tail.next = nodeBaru;
    this.tail = nodeBaru;
  }
  dequeue() {
    if (!this.head) return undefined;
    const nilaiDepan = this.head.value;
    this.head = this.head.next;
    if (!this.head) this.tail = null;
    return nilaiDepan;
  }
}

const antreanKasir = new LinkedQueue();
antreanKasir.enqueue("Pelanggan 1");
antreanKasir.enqueue("Pelanggan 2");
console.log("Dilayani duluan:", antreanKasir.dequeue()); // "Pelanggan 1"

// 5. [Situasi] Mengurutkan data secara manual tanpa .sort() bawaan -> Insertion Sort
//    Time Complexity: Worst/Avg O(n^2), Best O(n) saat data hampir terurut
function insertionSort(arr) {
  const copy = [...arr];
  for (let i = 1; i < copy.length; i++) {
    const key = copy[i];
    let j = i - 1;
    while (j >= 0 && copy[j] > key) {
      copy[j + 1] = copy[j];
      j--;
    }
    copy[j + 1] = key;
  }
  return copy;
}

// 6. [Situasi] Mencari nilai sangat cepat pada array yang SUDAH TERURUT -> Binary Search O(log n)
function binarySearch(sortedArr, target) {
  let left = 0;
  let right = sortedArr.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (sortedArr[mid] === target) return mid;
    if (sortedArr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

const hargaTerurut = insertionSort([500, 150, 300, 200, 450]); // [150, 200, 300, 450, 500]
const indeksKetemu = binarySearch(hargaTerurut, 300);          // 2
console.log({ hargaTerurut, indeksKetemu });