// ARRAY METHODS

const numbers = [1, 2, 3, 4, 5];
// .push    : Menambahkan item baru di index terakhir array
numbers.push(1000);
console.log(numbers);

// .unshift : Menambahkan item baru di index paling awal array
numbers.unshift(0);
console.log(numbers);

const randomArr = ['Banten', true, 1000];
// .shift   : Menghapus item di index paling awal
randomArr.shift();
console.log(randomArr);

// .pop     : Menghapus item di index paling akhir
randomArr.pop();
console.log(randomArr);

// .splice  : Menambahkan, merubah, menghapus item di array
// .splice(startIndex, totalDataToDelete, newData, newData, newData, ...)
const fruits = ['Nanas', 'Anggur', 'Jeruk'];
fruits.splice(0, 2);
console.log(fruits);

const cars = ['Toyota', 'Daihatsu', 'Honda'];
cars.splice(1, 1, 'Wuling', 'Jaecoo');
console.log(cars);

const vegetables = ['Kol', 'Brokoli', 'Wortel'];
vegetables.splice(2, 0, 'Sawi');
console.log(vegetables);

// .concat  : Menggabungkan 2 array
const nums1 = [1, 2, 3];
const nums2 = [111, 222, 333];
const nums3 = [111, 222, 333];
const result = nums1.concat(nums2, nums3);
console.log(result);

// .slice
const programsInPurwadhika = ['JCWD', 'JCDM', 'JCBDA', 'JCAI'];
console.log(programsInPurwadhika.slice(0, 3)); // slice dari 0-2

// .includes   : Mengecek suatu data di dalam array
const students = ['Maharani', 'Adrian', 'Daffa'];
console.log(students.includes('Daffa')); // *kode sensitif kalo ada typo jadi false jawaban nya