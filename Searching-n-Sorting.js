/*
Terdapat dua algoritma pencarian dasar dengan cara kerja berbeda:

    1. Linear Search: Memeriksa elemen satu per satu dari awal sampai akhir (data tidak perlu terurut), 
       dengan best case O(1) dan average/worst case O(n).
    2. Binary Search: Menggunakan strategi Divide and Conquer pada array yang wajib sudah terurut dengan memeriksa nilai tengah (mid)
       dan membuang separuh bagian array di tiap langkah sehingga berkecepatan O(log n).
*/

// 1. Linear Search - O(n)
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

// 2. Binary Search - O(log n) -> Array WAJIB terurut!
function binarySearch(arr, left, right, target) {
  if (right >= left) {
    const mid = left + Math.floor((right - left) / 2);

    if (arr[mid] === target) return mid; // Ketemu di tengah
    if (arr[mid] > target) {
      return binarySearch(arr, left, mid - 1, target); // Cari di kiri
    }
    return binarySearch(arr, mid + 1, right, target);  // Cari di kanan
  }
  return -1;
}

console.log(linearSearch([2, 20, 10, 3], 20));            // Output: 1
const sortedArr = [2, 3, 4, 10, 40];
console.log(binarySearch(sortedArr, 0, sortedArr.length - 1, 10));      // Output: 3

/* 
Penjelasan: linearSearch menelusuri dari indeks 0 hingga menemukan 20 di indeks 1. 
Sebaliknya, binarySearch langsung melompat ke titik tengah (4 di indeks 2), melihat bahwa 10 > 4, 
lalu membuang separuh kiri dan langsung menemukan 10 di indeks 3. 
*/

// Untuk mengurutkan array secara langsung di tempatnya (in-place, Space Complexity O(1)), terdapat tiga algoritma sorting dasar:

//        Algoritma                  Mekanisme Pengurutan                Best Case       Average / Worst            Catatan Penggunaan
//------------------------------------------------------------------------------------------------------------------------------------------
//       Bubble Sort         Menukar pasangan elemen bersebelahan          O(n^2)            O(n^2)               Pendekatan brute force
//                          jika urutannya terbalik secara berulang                                                   paling sederhana
//------------------------------------------------------------------------------------------------------------------------------------------
//     Selection Sort    Mencari angka terkecil di sisa bagian belum       O(n^2)            O(n^2)                Selalu memindai penuh 
//                             terurut lalu menukarnya ke depan                                                    meski array sudah rapi
//------------------------------------------------------------------------------------------------------------------------------------------
//     Insertion Sort       Menggeser elemen kiri yang lebih besar          O(n)             O(n^2)             Sangat cepat untuk data kecil    
//                              ke kanan lalu menyisipkan key                                                        atau hampir terurut
//                                  (seperti kartu remi)

// 1. Bubble Sort - O(n^2)
function bubbleSort(arr) {
  const copy = [...arr];
  for (let i = 0; i < copy.length; i++) {
    for (let j = 0; j < copy.length - i - 1; j++) {
      if (copy[j + 1] < copy[j]) {
        [copy[j], copy[j + 1]] = [copy[j + 1], copy[j]]; // Swap posisi
      }
    }
  }
  return copy;
}

// 2. Selection Sort - O(n^2)
function selectionSort(arr) {
  const copy = [...arr];
  for (let i = 0; i < copy.length; i++) {
    let minIdx = i;
    for (let j = i + 1; j < copy.length; j++) {
      if (copy[j] < copy[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [copy[i], copy[minIdx]] = [copy[minIdx], copy[i]];
    }
  }
  return copy;
}

// 3. Insertion Sort - Best O(n), Worst O(n^2)
function insertionSort(arr) {
  const copy = [...arr];
  for (let i = 1; i < copy.length; i++) {
    const key = copy[i];
    let j = i - 1;
    while (j >= 0 && copy[j] > key) {
      copy[j + 1] = copy[j]; // Geser angka yang lebih besar ke kanan
      j--;
    }
    copy[j + 1] = key; // Sisipkan key di posisi yang tepat
  }
  return copy;
}

console.log(bubbleSort([5, 3, 8, 4, 6]));       // Output: [3, 4, 5, 6, 8]
console.log(selectionSort([29, 72, 98, 13]));   // Output: [13, 29, 72, 98]
console.log(insertionSort([12, 11, 13, 5, 6])); // Output: [5, 6, 11, 12, 13]

/*
Penjelasan: Ketiga fungsi di atas menyalin array terlebih dahulu ([...arr]) agar tidak merusak array asli.
pada bubbleSort, angka terbesar "mengapung" ke ujung kanan di tiap putaran; 
pada selectionSort, angka terkecil (13) dicari dulu lalu ditarik ke indeks 0;
sedangkan pada insertionSort, tiap angka baru (key) disisipkan ke posisi yang pas di barisan sebelah kirinya.
*/

