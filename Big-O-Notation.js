/*
Penyelesaian masalah menggunakan algoritma dilakukan secara sistematis melalui lima tahapan berurutan:

1. Understand: Memahami masalah dengan mengidentifikasi input, output, batasan (constraints), dan kasus ekstrem (edge cases).
2. Strategize: Merencanakan pendekatan terbaik, seperti memilih antara iterasi, rekursi, sorting, atau searching.
3. Implement (Konseptual): Menuliskan langkah logika secara runtut dalam bahasa sehari-hari untuk memperjelas alur berpikir.
4. Pseudocode: Menuangkan logika ke dalam instruksi terstruktur berbahasa sederhana yang tidak terikat pada sintaks bahasa pemrograman tertentu.
5. Coding: Menerjemahkan pseudocode menjadi kode TypeScript yang siap dieksekusi.
*/

// Contoh Penerapan (Mencari Angka Terbesar dalam Array):
/* Pseudocode:
   FUNCTION findLargest(numbers):
     SET largest = numbers[0]
     FOR each number in numbers:
       IF number > largest: largest = number
     RETURN largest
*/
function findLargest(numbers) {
  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }
  return largest;
}

console.log(findLargest([5, 2, 9, 1, 7])); // Output: 9

/*
Penjelasan: Fungsi menetapkan elemen indeks ke-0 (5) sebagai nilai terbesar awal, 
lalu membandingkannya satu per satu dengan elemen berikutnya dan memperbarui largest setiap kali menemukan angka yang lebih besar (9).
*/

//  Notasi Big O                      Nama Kompleksitas                        Performa                        Contoh Operasi / Algoritma
//----------------------------------------------------------------------------------------------------------------------------------------------
/*     O(1)                             Constant Time                         Sangat cepat                            /*Akses indeks*/  
/*                                                                langkah tetap berapa pun ukuran data*/        array (arr[5]), Stack.push()
//----------------------------------------------------------------------------------------------------------------------------------------------
/*   O(log n)                          Logarithmic Time                       Sangat baik                               Binary Search*/
/*                                                                 area proses dibagi dua tiap langkah*/
//----------------------------------------------------------------------------------------------------------------------------------------------
/*     O(n)                              Linear Time                              Baik                        Linear Search, satu (for) loop*/
/*                                                              langkah bertambah sebanding ukuran input*/
//----------------------------------------------------------------------------------------------------------------------------------------------
/*  O(n log n)                         Log-Linear Time              Standar terbaik untuk algoritma                 Merge Sort, Quick Sort*/
/*                                                                         sorting data besar*/
//----------------------------------------------------------------------------------------------------------------------------------------------
/*    O(n^2)                            Quadratic Time          Lambat pada data besar akibat nested loop       Bubble Sort, Selection Sort, */
/*                                                                                                                      Insertion Sort*/
//----------------------------------------------------------------------------------------------------------------------------------------------
/*    O(2^n)                           Exponential Time                      Sangat buruk                    Fibonacci rekursif tanpa memoization*/
/*                                                                  cepat macet saat $n$ membesar*/