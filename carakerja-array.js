// menjumlahkan seluruh angka di dalam array
// penjumlahan
let angkaa = [10, 20, 30];
let hasil = 0;
for (let i = 0; i < angkaa.length; i++) {
    hasil += angkaa[i];                       //hasil +/-/*/(/)= angka[i];
}
console.log(hasil); // 60

// menyelipkan sebuah teks
let buah = ["Apel", "Jeruk", "Mangga"];
buah.splice(1, 0, "Pisang");                // Menyelipkan "Pisang" di indeks ke-1 (di antara Apel dan Jeruk)
console.log(buah); 

let hewan = ["Kucing", "Anjing"];
hewan.push("Kelinci"); // Hasil: ["Kucing", "Anjing", "Kelinci"]

let hewani = ["Kucing", "Anjing"];
hewan.unshift("Burung"); // Hasil: ["Burung", "Kucing", "Anjing"]

const warnaLama = ["Merah", "Biru"];
const warnaBaru = warnaLama.toSpliced(1, 0, "Kuning");

console.log(warnaLama); // ["Merah", "Biru"] (Tetap)
console.log(warnaBaru); // ["Merah", "Kuning", "Biru"] (Array baru)

const angka = [1, 2, 3, 4, 5];

// 1. Mengalikan semua angka dengan 2
const kaliDua = angka.map(item => item * 2); // [2, 4, 6, 8, 10]

// 2. Mengambil angka yang lebih besar dari 2
const lebihDariDua = angka.filter(item => item > 2); // [3, 4, 5]

// 3. Menjumlahkan semua angka
const total = angka.reduce((akumulator, nilaiSekarang) => akumulator + nilaiSekarang, 0); // 15

// 4. Mengambil data dari indeks 1 sampai sebelum indeks 4
const potongan = angka.slice(1, 4); // [2, 3, 4]

// Menggabungkan & Menyalin Data (Spread Operator)
const timA = ["Andi", "Budi"];
const timB = ["Citra", "Deni"];

// Menggabungkan dua array dan menambah data baru
const semuaTim = [...timA, ...timB, "Eka"]; 
// Hasil: ["Andi", "Budi", "Citra", "Deni", "Eka"]

// Mencari & Mengurutkan Data

const skor = [40, 10, 100, 25];

const adaSeratus = skor.includes(100); // true
const cariBesar = skor.find(s => s > 50); // 100

// Mengurutkan angka dari terkecil ke terbesar secara aman
const urutTerkecil = [...skor].sort((a, b) => a - b); // [10, 25, 40, 100]
