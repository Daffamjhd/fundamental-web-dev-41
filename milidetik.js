// JavaScript memberikan hasil dalam milidetik.

//  Satuan                    Nilai
//  1 detik                  1.000 ms
//  1 menit                  60.000 ms
//   1 jam                 3.600.000 ms      
//   1 hari                86.400.000 ms

// CONTOH SOAL
const date1 = '2022-01-20';
const date2 = '2022-01-22';
const dateOne = new Date(date1);
const dateTwo = new Date(date2);
const perbedaan = dateTwo - dateOne
const perbedaanHari = perbedaan/86400000;
console.log('perbedaan:', perbedaanHari);