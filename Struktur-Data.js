/*
Pada TypeScript digunakan Generics (<T>) agar struktur data dapat dipakai ulang di berbagai tipe data secara ketat, 
sedangkan di JavaScript murni (.js) setiap class bersifat dynamically typed sehingga otomatis dapat menampung 
angka, teks, maupun objek tanpa perlu menuliskan <T>.
*/

// Lima struktur data utama dalam pengembangan perangkat lunak meliputi:
/*
    1. Array: Penyimpanan memori berurutan berbasis indeks; sangat cepat untuk akses indeks arr[i] (O(1)) 
       dan tambah di akhir .push() (O(1)), tetapi lambat untuk pencarian nilai (O(n)) 
       serta tambah/hapus di awal (.unshift() / .shift() memakan O(n) karena menggeser seluruh elemen lain).
    2. Linked List: Rangkaian simpul (Node) berisi nilai (value) dan penunjuk (next) ke simpul berikutnya hingga null 
       (memiliki jenis Single, Doubly, Circular, dan Circular Doubly); tambah/hapus di awal sangat cepat (O(1)), 
       namun akses berdasarkan posisi indeks memakan O(n) karena harus ditelusuri dari head.
    3. Stack (LIFO — Last-In, First-Out): Tumpukan di mana elemen terakhir yang masuk adalah yang pertama keluar; 
       operasi push, pop, dan peek semuanya O(1), digunakan untuk fitur Undo, tombol Back browser, dan call stack.
    4. Queue (FIFO — First-In, First-Out): Antrean di mana elemen pertama yang masuk (enqueue di belakang) 
       akan keluar pertama (dequeue dari depan), dipakai pada antrean cetak dan algoritma BFS; 
       implementasi optimal wajib memakai Linked List (O(1)) karena array.shift() lambat (O(n)).
    5. Hash Map / Hash Table (Map): Penyimpanan pasangan Key-Value menggunakan Hash Function 
       untuk memetakan kunci langsung ke indeks memori (tabrakan indeks/collision ditangani dengan chaining Linked List); 
       operasi set, get, has, dan delete rata-rata berkecepatan O(1).
*/

// A. Stack (LIFO) untuk Fitur Undo — O(1)

class Stack {
  constructor() {
    this.storage = [];
  }

  push(item) {
    this.storage.push(item); // Tambah ke puncak tumpukan - O(1)
  }

  pop() {
    return this.storage.pop(); // Ambil & hapus dari puncak - O(1)
  }

  peek() {
    return this.storage[this.storage.length - 1]; // Intip puncak tanpa menghapus - O(1)
  }

  isEmpty() {
    return this.storage.length === 0;
  }
}

const riwayatUndo = new Stack();
riwayatUndo.push("Tulis Judul");
riwayatUndo.push("Sisipkan Gambar");

console.log(riwayatUndo.peek()); // Output: "Sisipkan Gambar"
console.log(riwayatUndo.pop());  // Output: "Sisipkan Gambar" (keluar paling dulu)
console.log(riwayatUndo.peek()); // Output: "Tulis Judul"

/*
Penjelasan: Karena menggunakan array di bagian ujung belakang (.push() dan .pop()), tidak ada pergeseran indeks yang terjadi 
sehingga semua operasi Stack murni berkecepatan konstan O(1).
*/

// B. Linked List & Queue Optimal (FIFO) — O(1)

class ListNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedQueue {
  constructor() {
    this.head = null; // Antrean paling depan (Front)
    this.tail = null; // Antrean paling belakang (Back)
  }

  // Masuk antrean dari belakang - O(1)
  enqueue(item) {
    const newNode = new ListNode(item);
    if (!this.tail) {
      this.head = newNode;
      this.tail = newNode;
      return;
    }
    this.tail.next = newNode;
    this.tail = newNode;
  }

  // Keluar antrean dari depan tanpa menggeser elemen lain - O(1)
  dequeue() {
    if (!this.head) return undefined;
    const frontValue = this.head.value;
    this.head = this.head.next;
    if (!this.head) this.tail = null;
    return frontValue;
  }
}

const antreanPrinter = new LinkedQueue();
antreanPrinter.enqueue("Slip_Gaji.pdf");
antreanPrinter.enqueue("Invoice_Klien.pdf");

console.log(antreanPrinter.dequeue()); // Output: "Slip_Gaji.pdf" (masuk pertama, keluar pertama)
console.log(antreanPrinter.dequeue()); // Output: "Invoice_Klien.pdf"

/*
Penjelasan: Jika Queue dibuat memakai array biasa lalu memanggil this.storage.shift(), 
JavaScript harus menggeser seluruh indeks elemen tersisa (O(n)). Dengan Linked List berpointer head dan tail, 
dequeue() cukup memindahkan penunjuk this.head = this.head.next dalam waktu instan O(1).
*/

// C. Hash Map (Map) untuk Akses Cepat O(1) & Optimasi Algoritma

// 1. Operasi dasar Hash Map bawaan JavaScript - Rata-rata O(1)
const userRoles = new Map();
userRoles.set(101, "Admin");
userRoles.set(102, "User");
userRoles.set(103, "Guest");

console.log(userRoles.get(101)); // Output: "Admin"
console.log(userRoles.has(102)); // Output: true
userRoles.delete(103);

// 2. Studi Kasus Algoritma: Mencari Majority Element (> n/2 kali) dalam O(n)
function findMajorityElement(nums) {
  const counts = new Map();
  const limit = Math.floor(nums.length / 2);

  for (const num of nums) {
    const total = (counts.get(num) || 0) + 1;
    if (total > limit) return num;
    counts.set(num, total);
  }
  return null;
}

console.log(findMajorityElement([2, 2, 1, 1, 1, 2, 2])); // Output: 2

/*
Penjelasan: Map menyimpan pasangan kunci-nilai dengan akses rata-rata $O(1)$. Pada findMajorityElement, 
Map mencatat frekuensi kemunculan tiap angka sambil berjalan satu kali melewati array ($O(n)$), 
sehingga kita tidak perlu menggunakan nested loop ($O(n^2)$) untuk menghitung ulang angka yang sama.
*/