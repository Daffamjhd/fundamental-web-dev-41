// Pembulatan Angka (Rounding)
// Math.round(x): Membulatkan angka ke bilangan bulat terdekat (.5 ke atas).
Math.round(4.6); // 5
Math.round(4.4); // 4

// Math.ceil(x): Membulatkan angka ke atas (ceiling)
Math.ceil(4.1); // 5

// Math.floor(x): Membulatkan angka ke bawah (floor)
Math.floor(4.9); // 4

// Math.trunc(x): Menghapus angka di belakang koma (mengambil bilangan bulatnya saja).
Math.trunc(4.9); // 4

// Perpangkatan & Akar
// Math.pow(x, y): Menghitung x pangkat y (alternatif dari operator x ** y)
Math.pow(2, 3); // 8 (2 pangkat 3)

// Math.sqrt(x): Menghitung akar kuadrat (square root) dari x
Math.sqrt(16); // 4

// Math.cbrt(x): Menghitung akar pangkat tiga (cube root) dari x
Math.cbrt(27); // 3

// Nilai Maksimum, Minimum & Absolut
// Math.max(a, b, c, ...): Mencari angka terbesar dari sekumpulan angka.
Math.max(10, 50, 20); // 50

// Math.min(a, b, c, ...): Mencari angka terkecil dari sekumpulan angka.
Math.min(10, 50, 20); // 10

// Math.abs(x): Mengubah angka negatif menjadi positif (nilai mutlak)
Math.abs(-15); // 15

// Angka Acak (Random)
// Math.random(): Menghasilkan angka desimal acak antara 0 (inklusif) hingga kurang dari 1 (eksklusif)
Math.random(); // Contoh: 0.72839102...
// Tips untuk membuat angka acak bulat dari 1 sampai 10:
let acak = Math.floor(Math.random() * 10) + 1;

// Konstanta Matematika
// Math.PI: Nilai π (≈ 3.14159...)
// Math.E: Bilangan Euler (≈ 2.718...)

// Trigonometri & Logaritma
// Math.sin(x), Math.cos(x), Math.tan(x): 
// Menghitung sinus, kosinus, dan tangen (nilai x dalam satuan radian, bukan derajat)
// Math.log(x): Logaritma natural (basis e)
// Math.log10(x): Logaritma basis 10

// Tips di VS Code:
// Saat mengetik Math. (dengan tanda titik) di dalam file .js di VS Code, 
// fitur IntelliSense akan otomatis memunculkan daftar lengkap semua metode 
// beserta penjelasan singkat dan contoh parameternya.
